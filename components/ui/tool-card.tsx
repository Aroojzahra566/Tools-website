import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ToolLogo } from "@/components/tool-logo";
import { toolPath, type Tool } from "@/lib/tools";

/**
 * Tool card. The whole card is clickable (via a stretched link on the title),
 * and it always navigates to the tool page.
 */
export function ToolCard({ tool, headingLevel = "h3" }: { tool: Tool; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group card relative flex h-full flex-col p-6 transition-colors duration-150 hover:border-brand-200 has-focus-visible:border-brand-600">
      <ToolLogo slug={tool.slug} className="size-11 rounded-xl" />
      <Heading className="mt-4 text-lg font-semibold text-ink-900">
        <Link href={toolPath(tool.slug)} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
          {tool.name}
        </Link>
      </Heading>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-600">{tool.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600" aria-hidden="true">
        Open tool
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
