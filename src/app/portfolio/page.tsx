import { projects } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

export const metadata = buildMetadata({
  title: "Portfolio & Case Studies",
  description:
    "Explore Webcraft05 case studies across FinTech, E-Commerce 3D, Healthcare, and Real Estate.",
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

      <PortfolioGrid projects={projects} />

      <SeoContentBlock topic="Real Estate, CRM, Restaurant, E-Commerce & SaaS Case Studies" />
    </div>
  );
}

