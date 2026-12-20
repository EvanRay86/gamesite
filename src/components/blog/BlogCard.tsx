import Link from "next/link";
import type { BlogPost } from "@/types/blog";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col bg-white rounded-[1.125rem] border border-border
                 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 no-underline"
    >
      <div className="flex flex-1 flex-col items-start p-6">
        <span className="inline-block text-xs font-semibold text-[#633ab9] bg-[#f1ebff] rounded-full px-3 py-1 mb-4">
          {post.category}
        </span>
        <h2 className="text-xl leading-tight tracking-tight font-bold text-text-primary group-hover:text-[#bc334c] transition-colors">
          {post.title}
        </h2>
        <p className="text-text-dim mt-2 leading-normal line-clamp-3">
          {post.excerpt}
        </p>
        {post.published_at && (
          <time dateTime={post.published_at} className="text-text-muted text-sm pt-5 mt-auto">
            {formatDate(post.published_at)}
          </time>
        )}
      </div>
    </Link>
  );
}
