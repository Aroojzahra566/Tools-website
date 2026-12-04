"use client";

import { useId, useRef, useState } from "react";
import QRCode from "qrcode";
import { CircleCheck, Download, QrCode, RotateCcw, TriangleAlert } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { Notice } from "@/components/ui/notice";
import { contrastRatio, isLighter } from "@/lib/tools/color";
import { downloadBlob } from "@/lib/tools/download";
import { wifiPayload, type WifiSecurity } from "@/lib/tools/qr";

type Level = "L" | "M" | "Q" | "H";
type Kind = "text" | "wifi";

/** Byte capacity of the largest QR code (version 40) at each error-correction level, from ISO/IEC 18004. */
const CAPACITY: Record<Level, number> = { L: 2953, M: 2331, Q: 1663, H: 1273 };
const LEVELS: { value: Level; label: string }[] = [
  { value: "L", label: "Low (7%): most data, smallest code" },
  { value: "M", label: "Medium (15%): good for screens and most prints" },
  { value: "Q", label: "Quartile (25%): printed codes that may get scuffed" },
  { value: "H", label: "High (30%): outdoor signs, rough surfaces" },
];
const DEFAULTS = { size: 512, fg: "#0b1a33", bg: "#ffffff", level: "M" as Level };

interface Settings {
  kind: Kind;
  text: string;
  ssid: string;
  wifiPassword: string;
  security: WifiSecurity;
  hidden: boolean;
  size: number;
  fg: string;
  bg: string;
  level: Level;
}

const INITIAL: Settings = { kind: "text", text: "", ssid: "", wifiPassword: "", security: "WPA", hidden: false, ...DEFAULTS };

type ScanResult = { status: "checking" } | { status: "ok" } | { status: "inverted" } | { status: "mismatch" } | { status: "failed" };

const encoder = new TextEncoder();

function payloadOf(s: Settings): string {
  return s.kind === "wifi"
    ? wifiPayload({ ssid: s.ssid, password: s.wifiPassword, security: s.security, hidden: s.hidden })
    : s.text;
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-lg border border-line-strong bg-paper p-1.5 pr-3 focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-600/20">
        <input
          id={id}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-10 cursor-pointer rounded-md border-0 bg-transparent p-0"
        />
        <span className="font-mono text-sm text-ink-700 uppercase">{value}</span>
      </div>
    </div>
  );
}

/**
 * Reads the finished code back from the canvas with an independent decoder (jsQR), the same way a scanner app
 * reads a photo, and compares the result with the text that was meant to be encoded.
 */
async function scanCheck(canvas: HTMLCanvasElement, expected: string): Promise<ScanResult> {
  const { default: jsQR } = await import("jsqr");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { status: "failed" };
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const normal = jsQR(data, width, height, { inversionAttempts: "dontInvert" });
  if (normal) return normal.data === expected ? { status: "ok" } : { status: "mismatch" };
  // "attemptBoth" rather than "onlyInvert", which throws in jsQR 1.4.0. The normal pass already failed above.
  const inverted = jsQR(data, width, height, { inversionAttempts: "attemptBoth" });
  if (inverted) return inverted.data === expected ? { status: "inverted" } : { status: "mismatch" };
  return { status: "failed" };
}

export function QrCodeGenerator() {
  const [settings, setSettings] = useState<Settings>(INITIAL);
  const [generated, setGenerated] = useState<Settings | null>(null);
  const [scan, setScan] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const id = useId();

  const payload = payloadOf(settings);
  const capacity = CAPACITY[settings.level];
  const bytes = encoder.encode(payload).length;
  const tooLong = bytes > capacity;
  const ratio = contrastRatio(settings.fg, settings.bg);
  const lowContrast = ratio < 4;
  const inverted = isLighter(settings.fg, settings.bg);
  const stale = generated !== null && JSON.stringify(generated) !== JSON.stringify(settings);

  function set<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((s) => ({ ...s, [key]: value }));
  }

  async function generate() {
    setError(null);
    if (settings.kind === "text" && !settings.text.trim()) {
      setError("Enter some text or a URL to encode.");
      return;
    }
    if (settings.kind === "wifi" && !settings.ssid.trim()) {
      setError("Enter the Wi-Fi network name exactly as it appears on your devices.");
      return;
    }
    if (settings.kind === "wifi" && settings.security !== "nopass" && !settings.wifiPassword) {
      setError("Enter the Wi-Fi password, or choose “No password” for an open network.");
      return;
    }
    if (tooLong) {
      setError(
        `This content is ${bytes.toLocaleString()} bytes. At this error-correction level a QR code can hold at most ${capacity.toLocaleString()} bytes. Shorten it or choose a lower level.`,
      );
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      // The content is encoded exactly as entered. Nothing is added, shortened or redirected.
      await QRCode.toCanvas(canvas, payload, {
        width: settings.size,
        // Quiet zone of 4 modules, the width recommended by the QR code standard (ISO/IEC 18004).
        margin: 4,
        errorCorrectionLevel: settings.level,
        color: { dark: settings.fg, light: settings.bg },
      });
      setGenerated({ ...settings });
      setScan({ status: "checking" });
      setScan(await scanCheck(canvas, payload).catch((): ScanResult => ({ status: "failed" })));
    } catch (e) {
      setGenerated(null);
      setScan(null);
      setError(e instanceof Error ? `Could not create the QR code: ${e.message}` : "Could not create the QR code.");
    }
  }

  function downloadPng() {
    canvasRef.current?.toBlob((blob) => {
      if (blob) downloadBlob(blob, "qr-code.png");
      else setError("Your browser could not export the image. Try another browser.");
    }, "image/png");
  }

  async function downloadSvg() {
    if (!generated) return;
    try {
      const svg = await QRCode.toString(payloadOf(generated), {
        type: "svg",
        margin: 4,
        errorCorrectionLevel: generated.level,
        color: { dark: generated.fg, light: generated.bg },
      });
      downloadBlob(new Blob([svg], { type: "image/svg+xml" }), "qr-code.svg");
    } catch {
      setError("Could not create the SVG file.");
    }
  }

  function reset() {
    setSettings(INITIAL);
    setGenerated(null);
    setScan(null);
    setError(null);
  }

  const kindButton = (kind: Kind, label: string) => (
    <button
      type="button"
      aria-pressed={settings.kind === kind}
      onClick={() => set("kind", kind)}
      className={`btn ${settings.kind === kind ? "btn-primary" : "btn-secondary"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <form
        className="card space-y-5 p-5 sm:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          void generate();
        }}
        noValidate
      >
        <div>
          <p id={`${id}-kind`} className="field-label">
            What should the code contain?
          </p>
          <div role="group" aria-labelledby={`${id}-kind`} className="flex flex-wrap gap-2">
            {kindButton("text", "Link or text")}
            {kindButton("wifi", "Wi-Fi network")}
          </div>
        </div>

        {settings.kind === "text" ? (
          <div>
            <div className="flex items-end justify-between gap-2">
              <label htmlFor={`${id}-text`} className="field-label">
                Text or URL
              </label>
              <span className={`mb-1.5 text-xs tabular-nums ${tooLong ? "font-semibold text-danger-600" : "text-ink-600"}`}>
                {bytes.toLocaleString()} / {capacity.toLocaleString()} bytes
              </span>
            </div>
            <textarea
              id={`${id}-text`}
              value={settings.text}
              onChange={(e) => set("text", e.target.value)}
              rows={4}
              placeholder="https://example.com or any text"
              aria-invalid={tooLong || (error !== null && !settings.text.trim()) || undefined}
              aria-describedby={`${id}-text-hint`}
              className="field-input resize-y leading-relaxed"
            />
            <p id={`${id}-text-hint`} className="field-hint">
              The QR code will contain exactly this text. Include <code className="font-mono">https://</code> so phones
              recognise a link.
            </p>
          </div>
        ) : (
          <fieldset className="space-y-4">
            <legend className="sr-only">Wi-Fi network details</legend>
            <div>
              <label htmlFor={`${id}-ssid`} className="field-label">
                Network name (SSID)
              </label>
              <input
                id={`${id}-ssid`}
                value={settings.ssid}
                onChange={(e) => set("ssid", e.target.value)}
                autoComplete="off"
                spellCheck={false}
                className="field-input"
              />
              <p className="field-hint">Names are case-sensitive: “HomeWiFi” and “homewifi” are different networks.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-sec`} className="field-label">
                  Security
                </label>
                <select
                  id={`${id}-sec`}
                  value={settings.security}
                  onChange={(e) => set("security", e.target.value as WifiSecurity)}
                  className="field-input"
                >
                  <option value="WPA">WPA, WPA2 or WPA3</option>
                  <option value="WEP">WEP (old routers)</option>
                  <option value="nopass">No password</option>
                </select>
              </div>
              {settings.security !== "nopass" && (
                <div>
                  <label htmlFor={`${id}-wpw`} className="field-label">
                    Wi-Fi password
                  </label>
                  <input
                    id={`${id}-wpw`}
                    value={settings.wifiPassword}
                    onChange={(e) => set("wifiPassword", e.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                    className="field-input font-mono"
                  />
                </div>
              )}
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-800">
              <input
                type="checkbox"
                checked={settings.hidden}
                onChange={(e) => set("hidden", e.target.checked)}
                className="size-4 accent-brand-600"
              />
              The network is hidden (it doesn’t appear in the list of networks)
            </label>
            <p className="field-hint">
              Anyone who scans this code can read the password, so only put it where you would write the password itself.
              The details stay in your browser.
            </p>
          </fieldset>
        )}

        <div>
          <label htmlFor={`${id}-level`} className="field-label">
            Error correction
          </label>
          <select
            id={`${id}-level`}
            value={settings.level}
            onChange={(e) => set("level", e.target.value as Level)}
            aria-describedby={`${id}-level-hint`}
            className="field-input"
          >
            {LEVELS.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
          <p id={`${id}-level-hint`} className="field-hint">
            The share of the code that can be damaged or covered and still scan. Higher levels make the pattern denser.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor={`${id}-size`} className="field-label">
              Size (PNG)
            </label>
            <span className="mb-1.5 text-sm font-medium text-ink-800 tabular-nums">
              {settings.size} × {settings.size} px
            </span>
          </div>
          <input
            id={`${id}-size`}
            type="range"
            min={128}
            max={1024}
            step={32}
            value={settings.size}
            onChange={(e) => set("size", e.target.valueAsNumber)}
            className="w-full accent-brand-600"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ColorField label="Foreground" value={settings.fg} onChange={(v) => set("fg", v)} />
          <ColorField label="Background" value={settings.bg} onChange={(v) => set("bg", v)} />
        </div>

        {(lowContrast || inverted) && (
          <Notice tone="warning">
            {lowContrast
              ? `The colors have low contrast (${ratio.toFixed(1)}:1), so some phones may not scan the code. Aim for a dark foreground on a light background.`
              : "A light foreground on a dark background (an inverted code) can't be read by some scanner apps."}
          </Notice>
        )}

        <div className="flex flex-wrap gap-2 border-t border-line pt-5">
          <button type="submit" className="btn btn-primary">
            <QrCode className="size-4" aria-hidden="true" />
            Generate QR code
          </button>
          {settings.kind === "text" && <CopyButton text={settings.text} label="Copy text" />}
          <button type="button" className="btn btn-ghost" onClick={reset}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </form>

      <div className="card flex flex-col p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-ink-900">Preview</h2>
        <div className="mt-4 flex aspect-square w-full items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface p-4">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={
              generated
                ? generated.kind === "wifi"
                  ? `QR code for Wi-Fi network ${generated.ssid}`
                  : `QR code containing: ${generated.text}`
                : "QR code preview"
            }
            className={`h-auto! max-h-full w-full! max-w-[300px] rounded-md [image-rendering:pixelated] ${generated ? "" : "hidden"}`}
          />
          {!generated && (
            <p className="max-w-[220px] text-center text-sm text-ink-600">
              Enter your content and select <span className="font-medium text-ink-800">Generate QR code</span>.
            </p>
          )}
        </div>

        <div className="mt-4 space-y-3">
          {error && (
            <Notice tone="error" live>
              {error}
            </Notice>
          )}
          {stale && !error && (
            <Notice tone="info" live>
              Your settings have changed. Select Generate QR code to update the preview and download.
            </Notice>
          )}
          {generated && !stale && scan && scan.status !== "checking" && (
            <div
              role="status"
              className={`flex gap-2 rounded-lg border px-3 py-2.5 text-sm ${
                scan.status === "ok" ? "border-brand-200 bg-brand-50 text-ink-800" : "border-warning-500/40 bg-warning-50 text-ink-800"
              }`}
            >
              {scan.status === "ok" ? (
                <CircleCheck className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" />
              ) : (
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warning-700" aria-hidden="true" />
              )}
              <span>
                {scan.status === "ok" && "Scan check passed: a QR decoder read this code back as exactly your content."}
                {scan.status === "inverted" &&
                  "The code only decodes when the colors are inverted. Many phone cameras can't read it; use a dark foreground on a light background."}
                {scan.status === "mismatch" && "The decoded content didn't match what you entered. Don't use this code; try again."}
                {scan.status === "failed" &&
                  "The scan check couldn't read this code. Increase the contrast between the colors before using it."}
              </span>
            </div>
          )}
          {generated && (
            <p className="text-xs text-ink-600">
              PNG: {generated.size} × {generated.size} px. SVG: scales to any size without blurring, best for print.
              Still test-scan with your phone before printing many copies.
            </p>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="btn btn-primary" onClick={downloadPng} disabled={!generated || stale}>
              <Download className="size-4" aria-hidden="true" />
              PNG
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => void downloadSvg()} disabled={!generated || stale}>
              <Download className="size-4" aria-hidden="true" />
              SVG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
