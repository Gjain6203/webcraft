import Link from "next/link";
import { companyInfo } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = buildMetadata({
  title: "About Webcraft.in",
  description:
    "Learn about Webcraft.in—our engineering philosophy, core values, and two-phase scalable web architecture.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "About", href: "/about" }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          About {companyInfo.name}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-300">
          {companyInfo.description}
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {companyInfo.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
          >
            <p className="text-3xl font-bold text-sky-400">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Our Engineering Principles
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {companyInfo.values.map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{val.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap gap-4">
        <Link
          href="/contact"
          className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400"
        >
          Talk to Our Team
        </Link>
        <Link
          href="/portfolio"
          className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Explore Our Work
        </Link>
      </div>

      <SeoContentBlock topic="About Webcraft.in — Full-Stack, 3D & Mobile App Studio" />
    </div>
  );
}

