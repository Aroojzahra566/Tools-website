import Link from "next/link";
import { useId } from "react";
import { siteConfig } from "@/lib/site";

/**
 * Brand mark: a browser window with a violet-to-blue gradient, three window
 * dots, and a crossed wrench and screwdriver ("useful tools in your browser").
 * It is a simplified vector version of the source artwork in
 * docs/brand/quicktoolsworld-logo-source.png. The glow and orbit ring from that
 * artwork are left out: they blur at favicon size and add weight to every page.
 *
 * The same drawing is used by app/icon.svg, app/apple-icon.tsx and
 * app/opengraph-image.tsx; keep them in sync when changing it.
 */
export const logoColors = {
  violet: "#8b2cf5",
  indigo: "#3a3ff0",
  blue: "#1d8bff",
  white: "#ffffff",
};

/** The drawing inside a 32×32 viewBox. `uid` keeps gradient and mask ids unique on the page. */
export function LogoArt({ uid }: { uid: string }) {
  const bg = `${uid}-bg`;
  const notch = `${uid}-notch`;
  return (
    <>
      <defs>
        <linearGradient id={bg} x1="0" y1="32" x2="32" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={logoColors.violet} />
          <stop offset="0.5" stopColor={logoColors.indigo} />
          <stop offset="1" stopColor={logoColors.blue} />
        </linearGradient>
        <mask id={notch} maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
          <rect width="32" height="32" fill="#fff" />
          <rect x="21.1" y="11.4" width="3" height="5.2" rx="0.6" transform="rotate(45 22.6 14)" fill="#000" />
        </mask>
      </defs>
      <rect width="32" height="32" rx="8" fill={`url(#${bg})`} />
      <path d="M0 11.25H32" stroke={logoColors.white} strokeOpacity="0.28" strokeWidth="0.75" />
      <circle cx="7" cy="6.4" r="1.55" fill={logoColors.white} />
      <circle cx="11.6" cy="6.4" r="1.55" fill={logoColors.white} />
      <circle cx="16.2" cy="6.4" r="1.55" fill={logoColors.white} />
      {/* Screwdriver: handle top-left, shaft to bottom-right. */}
      <path d="M10 15.1L12.9 18" stroke={logoColors.white} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M13.4 18.5L22.4 27.5" stroke={logoColors.white} strokeWidth="1.9" strokeLinecap="round" />
      {/* Wrench: shaft bottom-left, open head top-right. */}
      <g mask={`url(#${notch})`}>
        <path d="M9.6 27.4L18.6 18.4" stroke={logoColors.white} strokeWidth="2.9" strokeLinecap="round" />
        <circle cx="20.6" cy="16.2" r="3.9" fill={logoColors.white} />
      </g>
    </>
  );
}

export function LogoMark({ className = "size-8" }: { className?: string }) {
  const uid = `qtw${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <LogoArt uid={uid} />
    </svg>
  );
}

export function Wordmark({ className = "text-lg" }: { className?: string }) {
  const [first, second] = siteConfig.wordmark;
  return (
    <span className={`font-bold tracking-tight text-ink-900 ${className}`}>
      {first}
      <span className="text-brand-600">{second}</span>
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5 rounded-lg" aria-label={`${siteConfig.name} home`}>
      <LogoMark className="size-8 transition-transform duration-200 group-hover:-rotate-6" />
      <Wordmark />
    </Link>
  );
}
