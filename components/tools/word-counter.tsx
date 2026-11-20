"use client";

import { useDeferredValue, useId, useMemo, useRef, useState } from "react";
import { Eraser, FileUp, Loader2 } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import {
  BRACKETS,
  analyzeText,
  formatDuration,
  stripBracketed,
  wordFrequency,
  type BracketKind,
} from "@/lib/tools/word-count";

const fmt = new Intl.NumberFormat("en-US");
const pct = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
const BRACKET_KINDS = Object.keys(BRACKETS) as BracketKind[];
const TOP_OPTIONS = [10, 25, 50] as const;
const MAX_TEXT_FILE_BYTES = 10 * 1024 * 1024;

type FileStatus = { kind: "idle" } | { kind: "loading"; name: string } | { kind: "done" | "error"; message: string };

export function WordCounter() {
  const [text, setText] = useState("");
  const [excluded, setExcluded] = useState<BracketKind[]>([]);
  const [ignoreStopWords, setIgnoreStopWords] = useState(false);
  const [top, setTop] = useState<(typeof TOP_OPTIONS)[number]>(10);
  const [file, setFile] = useState<FileStatus>({ kind: "idle" });
  const fileInput = useRef<HTMLInputElement>(null);
  const id = useId();

  // Keeps typing responsive when very large documents are pasted.
  const deferred = useDeferredValue(text);
  const stripped = useMemo(() => stripBracketed(deferred, excluded), [deferred, excluded]);
  const stats = useMemo(() => analyzeText(stripped.text), [stripped.text]);
  const allWords = useMemo(
    () => (excluded.length ? analyzeText(deferred).words : stats.words),
    [deferred, excluded.length, stats.words],
  );
  const freq = useMemo(() => wordFrequency(stripped.text, { ignoreStopWords }), [stripped.text, ignoreStopWords]);
  const unique = useMemo(
    () => (ignoreStopWords ? wordFrequency(stripped.text).unique : freq.unique),
    [ignoreStopWords, stripped.text, freq.unique],
  );

  const primary = [
    { label: "Words", value: fmt.format(stats.words) },
    { label: "Characters", value: fmt.format(stats.characters) },
    { label: "Characters (no spaces)", value: fmt.format(stats.charactersNoSpaces) },
  ];
  const secondary = [
    { label: "Sentences", value: fmt.format(stats.sentences) },
    { label: "Paragraphs", value: fmt.format(stats.paragraphs) },
    { label: "Unique words", value: fmt.format(unique) },
    { label: "Reading time", value: formatDuration(stats.readingMinutes) },
    { label: "Speaking time", value: formatDuration(stats.speakingMinutes) },
  ];

  function toggleBracket(kind: BracketKind) {
    setExcluded((prev) => (prev.includes(kind) ? prev.filter((k) => k !== kind) : [...prev, kind]));
  }

  async function openFile(f: File) {
    const isPdf = f.type === "application/pdf" || /\.pdf$/i.test(f.name);
    const isText = f.type.startsWith("text/") || /\.(txt|md|markdown|csv|srt)$/i.test(f.name);
    if (!isPdf && !isText) {
      setFile({ kind: "error", message: "Choose a PDF or a plain-text file (.txt or .md). For Word documents, copy and paste the text." });
      return;
    }
    setFile({ kind: "loading", name: f.name });
    try {
      if (isPdf) {
        const { extractPdfText } = await import("@/lib/tools/pdf-text");
        const result = await extractPdfText(f);
        setText(result.text);
        const empty = result.emptyPages
          ? ` ${result.emptyPages} of them had no selectable text (possibly scanned or blank) and couldn’t be counted.`
          : "";
        setFile({
          kind: "done",
          message: `Loaded the text of ${f.name} (${result.pages} ${result.pages === 1 ? "page" : "pages"}).${empty} Headers, footers and page numbers are included, so delete them if your limit leaves them out.`,
        });
      } else {
        if (f.size > MAX_TEXT_FILE_BYTES) {
          setFile({ kind: "error", message: "This text file is larger than 10 MB. Paste the part you need instead." });
          return;
        }
        setText(await f.text());
        setFile({ kind: "done", message: `Loaded ${f.name}.` });
      }
    } catch (e) {
      // PdfTextError carries a message written for visitors; anything else gets a generic one.
      const message =
        e instanceof Error && "reason" in e
          ? e.message
          : "This file couldn’t be read. Try copying and pasting the text instead.";
      setFile({ kind: "error", message });
    }
  }

  const excludedWords = allWords - stats.words;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="card flex flex-col overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <label htmlFor={id} className="text-sm font-semibold text-ink-900">
              Your text
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInput}
                type="file"
                accept=".pdf,application/pdf,.txt,.md,text/plain,text/markdown"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void openFile(f);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => fileInput.current?.click()}
                disabled={file.kind === "loading"}
                aria-describedby={`${id}-file`}
              >
                {file.kind === "loading" ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <FileUp className="size-4" aria-hidden="true" />
                )}
                Open PDF or text file
              </button>
              <CopyButton text={text} label="Copy text" />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setText("");
                  setFile({ kind: "idle" });
                }}
                disabled={!text}
              >
                <Eraser className="size-4" aria-hidden="true" />
                Clear
              </button>
            </div>
          </div>
          <p
            id={`${id}-file`}
            role="status"
            aria-live="polite"
            className={
              file.kind === "idle"
                ? "sr-only"
                : `border-b border-line px-4 py-2.5 text-sm ${file.kind === "error" ? "bg-danger-50 text-danger-600" : "bg-brand-50 text-ink-800"}`
            }
          >
            {file.kind === "loading"
              ? `Reading ${file.name} in your browser…`
              : file.kind === "idle"
                ? "Opens a PDF with selectable text, or a .txt or .md file. The file is read in your browser and not uploaded."
                : file.message}
          </p>
          <textarea
            id={id}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start typing, paste your text, or open a PDF or text file. Counts update instantly."
            spellCheck
            aria-describedby={`${id}-help`}
            className="min-h-[320px] w-full flex-1 resize-y bg-paper px-4 py-4 text-base leading-relaxed text-ink-900 placeholder:text-ink-500 focus:outline-none sm:min-h-[420px]"
          />
          <fieldset className="border-t border-line px-4 py-3">
            <legend className="sr-only">Don’t count text in</legend>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="font-semibold text-ink-900" aria-hidden="true">
                Don’t count text in:
              </span>
              {BRACKET_KINDS.map((kind) => (
                <label key={kind} className="inline-flex cursor-pointer items-center gap-2 text-ink-700">
                  <input
                    type="checkbox"
                    className="size-4 accent-brand-600"
                    checked={excluded.includes(kind)}
                    onChange={() => toggleBracket(kind)}
                  />
                  <code className="text-[0.8125rem]">{BRACKETS[kind].label}</code>
                </label>
              ))}
            </div>
            {excluded.length > 0 && (
              <p className="mt-2 text-xs text-ink-600" aria-live="polite">
                {stripped.removed === 0
                  ? "No matching brackets found yet. Only complete pairs are left out."
                  : `Leaving out ${fmt.format(stripped.removed)} bracketed ${stripped.removed === 1 ? "passage" : "passages"} (${fmt.format(excludedWords)} ${excludedWords === 1 ? "word" : "words"}). All counts below use the remaining text.`}
              </p>
            )}
          </fieldset>
          <p id={`${id}-help`} className="border-t border-line bg-surface px-4 py-2.5 text-xs text-ink-600">
            {text
              ? "Your text stays in this browser tab. Nothing is saved or uploaded."
              : "Tip: paste an essay, article or chapter to see its length, reading time and most-used words."}
          </p>
        </div>

        <div className="space-y-4">
          <dl className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-3 lg:grid-cols-1">
            {primary.map((s) => (
              <div
                key={s.label}
                className="card flex min-w-0 items-baseline justify-between gap-3 px-4 py-3 min-[400px]:block min-[400px]:py-4"
              >
                <dt className="text-sm font-medium text-ink-600 min-[400px]:text-xs sm:text-sm">{s.label}</dt>
                <dd className="text-2xl font-bold tracking-tight break-all text-ink-900 tabular-nums min-[400px]:mt-1 sm:text-3xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
          <dl className="card divide-y divide-line">
            {secondary.map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className="text-sm text-ink-600">{s.label}</dt>
                <dd className="font-semibold text-ink-900 tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section aria-labelledby={`${id}-freq`} className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2 id={`${id}-freq`} className="text-base font-semibold text-ink-900">
            Word frequency
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2 text-ink-700">
              <input
                type="checkbox"
                className="size-4 accent-brand-600"
                checked={ignoreStopWords}
                onChange={(e) => setIgnoreStopWords(e.target.checked)}
              />
              Ignore common words (the, and, of…)
            </label>
            <label className="inline-flex items-center gap-2 text-ink-700">
              Show
              <select
                className="field-input w-auto! py-1"
                value={top}
                onChange={(e) => setTop(Number(e.target.value) as (typeof TOP_OPTIONS)[number])}
              >
                {TOP_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    Top {n}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {freq.rows.length === 0 ? (
          <p className="px-4 py-6 text-sm text-ink-600">
            Your most-used words appear here, with how many times each one is used and its share of the text.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">
                The {Math.min(top, freq.rows.length)} most frequent words, out of {fmt.format(freq.unique)} different
                words
              </caption>
              <thead className="bg-surface text-left text-ink-600">
                <tr>
                  <th scope="col" className="w-12 px-4 py-2 font-medium">
                    #
                  </th>
                  <th scope="col" className="px-4 py-2 font-medium">
                    Word
                  </th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">
                    Count
                  </th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">
                    Share
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {freq.rows.slice(0, top).map((row, i) => (
                  <tr key={row.word}>
                    <td className="px-4 py-2 text-ink-500 tabular-nums">{i + 1}</td>
                    <td className="px-4 py-2 font-medium break-all text-ink-900">{row.word}</td>
                    <td className="px-4 py-2 text-right text-ink-900 tabular-nums">{fmt.format(row.count)}</td>
                    <td className="px-4 py-2 text-right text-ink-600 tabular-nums">{pct.format(row.percent)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="border-t border-line bg-surface px-4 py-2.5 text-xs text-ink-600">
          Capitalisation is ignored, so “The” and “the” are one word. Share is the percentage of all counted words
          {ignoreStopWords ? ", after common words are removed" : ""}. The common-word list is English only.
        </p>
      </section>
    </div>
  );
}
