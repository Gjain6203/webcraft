import Image from "next/image";
import { notFound } from "next/navigation";
import { SITE_URL, blogPosts, getBlogImage, getBlogPostBySlug } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { NetlifyForm } from "@/components/forms/NetlifyForm";
import { getRemainingPageContent } from "@/data/webcraft-remaining-content";
import { PageContentRenderer } from "@/components/content/PageContentRenderer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    keywords: post.tags,
    image: getBlogImage(post.slug).src,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: "Webcraft.in",
    },
    publisher: {
      "@type": "Organization",
      name: "Webcraft.in",
      url: SITE_URL,
    },
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={articleJsonLd} />
      <Breadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <header className="space-y-4 border-b border-slate-800 pb-8">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="font-semibold text-sky-400">{post.category}</span>
          <span>•</span>
          <span>{post.publishedAt}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          {post.title}
        </h1>
      </header>

      <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16]">
        <Image
          src={getBlogImage(post.slug).src}
          alt={getBlogImage(post.slug).alt}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
          priority
        />
      </div>

      {(() => {
        const content = getRemainingPageContent(`/blog/${post.slug}`);
        if (content) {
          return (
            <PageContentRenderer
              sections={content.sections}
              faqs={content.faqs}
              relatedRoutes={content.relatedRoutes}
            />
          );
        }
        return (
          <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-300">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        );
      })()}

      <section className="mt-14 border-t border-slate-800 pt-10">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Need Help Building This? Contact Us
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Have a question or want to start a project? Send us a message directly.
          </p>
        </div>
        <NetlifyForm
          formName="contact-enquiry"
          submitLabel="Send Message"
          fields={[
            { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Your name" },
            { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@company.com" },
            { name: "subject", label: "Subject", type: "text", required: true, placeholder: post.title },
            { name: "message", label: "Message", type: "textarea", required: true, placeholder: "Tell us about your project..." },
          ]}
        />
      </section>
    </article>
  );
}

