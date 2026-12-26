import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = buildMetadata({
  title: "Portfolio & Case Studies",
  description:
    "Explore Webcraft.in case studies across FinTech, E-Commerce 3D, Healthcare, and Real Estate.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Portfolio", href: "/portfolio" }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Selected Work & Case Studies
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          Measurable business outcomes delivered through modern web engineering.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-7 transition-all hover:border-sky-500/50"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-sky-400">{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold text-white group-hover:text-sky-300">
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
              <div className="flex flex-wrap gap-2">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-sky-400">
                Case Study <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <SeoContentBlock topic="Real Estate, CRM, Restaurant, E-Commerce & SaaS Case Studies" />
    </div>
  );
}

