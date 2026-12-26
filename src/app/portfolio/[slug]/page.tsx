import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getProjectBySlug, projects } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Portfolio", href: "/portfolio" },
          { label: project.client, href: `/portfolio/${project.slug}` },
        ]}
      />

      <div className="space-y-4">
        <span className="text-sm font-semibold text-sky-400">
          {project.category} • {project.year}
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg text-slate-300">{project.summary}</p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-lg font-semibold text-white">The Challenge</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.challenge}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-lg font-semibold text-white">Our Solution</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.solution}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">Measurable Results</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {project.results.map((result) => (
            <li
              key={result}
              className="flex items-start gap-2 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>{result}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <Link
          href="/get-a-quote"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          Build Something Similar <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Comprehensive SEO & Architecture Breakdown */}
      <section className="mt-14 space-y-6 rounded-2xl border border-slate-800 bg-slate-900/30 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-white">
          Engineering, SEO &amp; Business Impact Across India
        </h2>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Designed and engineered by Webcraft.in (Jaipur, Rajasthan, India), this {project.category.toLowerCase()} solution demonstrates how modern Next.js App Router architecture, TypeScript, and mobile-first UI/UX directly drive higher organic Google rankings and customer conversions.
        </p>
        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <h3 className="text-sm font-semibold text-sky-400">Performance &amp; Core Web Vitals</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Optimized JavaScript bundles, AVIF/WebP media delivery, and server-side rendering ensure sub-second page loads across mobile networks in India.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <h3 className="text-sm font-semibold text-sky-400">Search Engine Optimization</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Built with semantic HTML5, canonical URLs, XML sitemaps, and structured JSON-LD data so search engines index every service and case study cleanly.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <h3 className="text-sm font-semibold text-sky-400">Scalable Full-Stack Ready</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Modular frontend architecture ready to connect with Node.js, Express.js, PHP, MySQL, and Flutter mobile apps as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

