import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "Sector-specific web engineering for SaaS, FinTech, E-Commerce D2C, Healthcare, and Real Estate.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Industries", href: "/industries" }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Digital Solutions for Different Industries
        </h1>
        <p className="mt-4 text-lg text-[#B8C2CE]">
          Different businesses need different workflows. Explore how websites, mobile apps and custom software can support healthcare, property, e-commerce, technology and financial services. Each solution is scoped according to the industry&apos;s information, operational and integration requirements.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <Link
            key={industry.slug}
            href={`/industries/${industry.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-sky-500/50"
          >
            <div>
              <h2 className="text-xl font-semibold text-white group-hover:text-sky-300">
                {industry.name}
              </h2>
              <p className="mt-2 text-sm text-slate-400">{industry.description}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-sm font-medium text-sky-400">
              <span>View Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>

      <SeoContentBlock topic="Industry-Specific Digital Platforms & Solutions" />
    </div>
  );
}

