"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { tools, toolPath } from "@/lib/tools";
import { ToolLogo } from "@/components/tool-logo";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "Tools", menu: true },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const toolPaths = new Set<string>(tools.map((t) => toolPath(t.slug)));

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  // Tool pages live at the root (e.g. /word-counter), so they count as part of "Tools".
  if (href === "/tools") return pathname === "/tools" || toolPaths.has(pathname);
  return pathname === href || pathname.startsWith(`${href}/`);
}

const linkBase = "relative flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors";
const linkIdle = "text-ink-600 hover:bg-surface hover:text-ink-900";

function ActiveBar() {
  return <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand-500" aria-hidden="true" />;
}

/** Desktop "Tools" disclosure menu: a button that shows links to every tool. */
function ToolsMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const active = isActive(pathname, "/tools");

  // Close on Escape (returning focus to the button), on a click outside, or when focus leaves the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`${linkBase} ${active ? "text-ink-900" : linkIdle}`}
      >
        Tools
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        {active && <ActiveBar />}
      </button>
      {open && (
        <div
          id={menuId}
          className="absolute top-full left-1/2 z-50 mt-2 w-[34rem] -translate-x-1/2 rounded-2xl border border-line bg-paper p-3 shadow-(--shadow-card-hover)"
        >
          <ul className="grid grid-cols-2 gap-1">
            {tools.map((tool) => {
              const href = toolPath(tool.slug);
              return (
                <li key={tool.slug}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === href ? "page" : undefined}
                    className="flex gap-3 rounded-xl p-3 hover:bg-surface aria-[current=page]:bg-brand-50"
                  >
                    <ToolLogo slug={tool.slug} className="size-8 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-ink-900">{tool.name}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink-600">{tool.summary}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 border-t border-line px-3 pt-3 pb-1">
            <Link
              href="/tools"
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Compare all tools
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur supports-backdrop-filter:bg-canvas/85">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              if ("menu" in item) {
                return (
                  <li key={item.href}>
                    <ToolsMenu pathname={pathname} />
                  </li>
                );
              }
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`${linkBase} ${active ? "text-ink-900" : linkIdle}`}
                  >
                    {item.label}
                    {active && <ActiveBar />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="btn btn-ghost -mr-2 px-2 md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open && (
        <div id={menuId} className="border-t border-line bg-paper md:hidden">
          <nav aria-label="Mobile" className="container-page py-3">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink-800 hover:bg-surface aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-700"
                  >
                    {"menu" in item ? "All tools" : item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 px-3 text-xs font-semibold tracking-wide text-ink-500 uppercase">Tools</p>
            <ul className="mt-1 grid grid-cols-1 gap-1 pb-2 min-[420px]:grid-cols-2">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={toolPath(tool.slug)}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === toolPath(tool.slug) ? "page" : undefined}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-surface hover:text-ink-900 aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-700"
                  >
                    <ToolLogo slug={tool.slug} className="size-6" />
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
