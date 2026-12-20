import type { Metadata } from "next";
import { buildArticleMetadata } from "@/lib/seo";
import { getPublishedPosts } from "@/lib/blog";
import { Icon } from "@/components/catalog/Icon";
import BlogCard from "@/components/blog/BlogCard";

export const metadata: Metadata = buildArticleMetadata({
  title: "Blog — Game Tips, Guides & Puzzle Strategy",
  description:
    "Game tips, strategy guides, and puzzle-solving insights from the Gamesite team. Level up your daily puzzle skills.",
  slug: "",
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto w-[var(--portal-width)] pt-7 pb-16 sm:pt-10">
      <h1 className="flex items-center gap-3 text-[clamp(1.95rem,3.2vw,2.5rem)] leading-tight font-[750] tracking-[-.035em] mb-2">
        <span className="text-[#7849da]"><Icon name="blog" size={34} /></span> Blog
      </h1>
      <p className="text-[var(--portal-muted)] sm:text-lg mb-7">
        Game tips, strategy guides, and puzzle-solving insights.
      </p>

      {posts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border-light p-10 text-center shadow-sm">
          <p className="text-text-dim text-sm">No posts yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
