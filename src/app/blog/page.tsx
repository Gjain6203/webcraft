import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts, getBlogImage } from "@/data";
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
        <h1 className="font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Website, Software and Business Technology Insights
        </h1>
        <p className="mt-4 text-lg text-[#B8C2CE]">
          Read practical articles about website development, technical SEO, mobile applications, business automation and software planning. Our aim is to help business owners and teams evaluate requirements before starting a digital project.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {sortedPosts.map((post) => {
          const img = getBlogImage(post.slug);
          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#243044] bg-[#101827]/60 transition-all hover:border-[#38BDF8]/60"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#060B16]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1ADBE]">
                    <span className="font-semibold text-[#38BDF8]">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold text-[#F8FAFC] group-hover:text-[#FF9D24]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1ADBE]">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#243044] pt-4 text-xs text-[#A1ADBE]">
                  <span>
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#FF9D24]">
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <SeoContentBlock topic="Web Engineering, 3D Performance & SEO Insights" />
    </div>
  );
}

