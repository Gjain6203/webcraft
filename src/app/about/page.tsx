import Link from "next/link";
import { companyInfo } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = buildMetadata({
  title: "About Webcraft05",
  description:
    "Learn about Webcraft05—our engineering philosophy, core values, and two-phase scalable web architecture.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "About", href: "/about" }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          About {companyInfo.name}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#B8C2CE]">
          We design and develop digital products that help businesses build a stronger online presence and improve everyday operations. Based in Jaipur, Rajasthan, India, we work directly with business owners, startups, healthcare clinics, schools, and growing enterprises.
        </p>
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

      <SeoContentBlock topic="About Webcraft05 — Full-Stack, 3D & Mobile App Studio" />
    </div>
  );
}

