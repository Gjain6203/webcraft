import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getPortfolioImage, getProjectBySlug, projects } from "@/data";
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
    image: getPortfolioImage(project.slug).src,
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

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <span className="text-sm font-semibold text-[#38BDF8]">
            {project.category} • {project.year}
          </span>
          <h1 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg text-[#A1ADBE]">{project.summary}</p>
        </div>
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16] lg:col-span-6">
          <Image
            src={getPortfolioImage(project.slug).src}
            alt={getPortfolioImage(project.slug).alt}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
            priority
          />
          <span className="absolute left-3 top-3 rounded-md bg-[#060B16]/85 px-2 py-0.5 text-[10px] font-medium text-[#A1ADBE]">
            Concept Preview
          </span>
        </div>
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

      {/* Contextual Service Links */}
      <section className="mt-14 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          Related Services
        </h2>
        <p className="mt-2 text-sm text-[#B8C2CE]">
          Explore how Webcraft05 builds similar {project.category.toLowerCase()} solutions for businesses in Jaipur and across India.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/services/custom-website-development"
            className="rounded-lg border border-[#263140] bg-[#090E18] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#FF9F24]"
          >
            Custom Website Development
          </Link>
          <Link
            href="/services/full-stack-apis"
            className="rounded-lg border border-[#263140] bg-[#090E18] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#FF9F24]"
          >
            Custom Software &amp; APIs
          </Link>
          <Link
            href="/project-estimator"
            className="rounded-lg border border-[#263140] bg-[#090E18] px-4 py-2 text-xs font-semibold text-[#38BDF8] hover:border-[#38BDF8]"
          >
            Estimate Project Cost
          </Link>
        </div>
      </section>
    </div>
  );
}

