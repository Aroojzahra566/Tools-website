import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { ToolLogo } from "@/components/tool-logo";
import { formatDate, postPath, type Post } from "@/lib/blog";
import { getTool } from "@/lib/tools";

/** Article card used on the blog listing, the homepage and related-article lists. */
export function PostCard({ post, headingLevel = "h3" }: { post: Post; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group card relative flex h-full flex-col p-6 transition-colors duration-150 hover:border-brand-200 has-focus-visible:border-brand-600">
      <p className="flex items-center gap-2 text-sm text-ink-600">
        {post.tool ? (
          <>
            <ToolLogo slug={post.tool} className="size-6 rounded-md" />
            <span>{getTool(post.tool).name}</span>
          </>
        ) : (
          <>
            <span className="grid size-6 place-items-center rounded-md bg-ink-900 text-white" aria-hidden="true">
              <LayoutGrid className="size-3.5" />
            </span>
            <span>All tools</span>
          </>
        )}
      </p>
      <Heading className="mt-3 text-lg leading-snug font-semibold text-ink-900">
        <Link
          href={postPath(post.slug)}
          className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-brand-700 focus-visible:outline-none"
        >
          {post.title}
        </Link>
      </Heading>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{post.description}</p>
      <p className="mt-4 text-sm text-ink-500">
        {post.updated !== post.published && "Updated "}
        <time dateTime={post.updated}>{formatDate(post.updated)}</time> · {post.readingMinutes} min read
      </p>
    </article>
  );
}
