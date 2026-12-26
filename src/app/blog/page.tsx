import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = buildMetadata({
  title: "Engineering Blog & Insights",
  description:
    "Articles on Next.js App Router, Three.js performance, Core Web Vitals, and Netlify edge deployments.",
  path: "/blog",
});

export default function BlogPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Engineering & Design Insights
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          Deep dives into modern web architecture, 3D optimization, and SEO.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {sortedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-sky-500/50"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-sky-400">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-white group-hover:text-sky-300">
                {post.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {post.excerpt}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
              <span>
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-sky-400">
                Read Article <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <SeoContentBlock topic="Web Engineering, 3D Performance & SEO Insights" />
    </div>
  );
}

