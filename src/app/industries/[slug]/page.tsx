import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getIndustryBySlug, industries } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return buildMetadata({
    title: `${industry.name} Web Solutions`,
    description: industry.description,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Industries", href: "/industries" },
          { label: industry.name, href: `/industries/${industry.slug}` },
        ]}
      />

      <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
        {industry.name}
      </h1>
      <p className="mt-3 text-xl text-sky-300">{industry.tagline}</p>
      <p className="mt-4 text-base leading-relaxed text-slate-300">
        {industry.description}
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-lg font-semibold text-white">Common Challenges</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {industry.challenges.map((c) => (
              <li key={c} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-lg font-semibold text-white">Our Solutions</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {industry.solutions.map((s) => (
              <li key={s} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-sky-500/30 bg-sky-950/20 p-6">
        <div className="flex gap-8">
          {industry.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-bold text-sky-400">{m.value}</p>
              <p className="text-xs text-slate-400">{m.label}</p>
            </div>
          ))}
        </div>
        <Link
          href="/consultation"
          className="inline-flex items-center gap-2 rounded-xl bg-[#FF9F24] px-5 py-3 text-sm font-semibold text-[#111827] hover:bg-[#FFB347]"
        >
          Request Industry Consultation <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6">
        <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
          Recommended Services &amp; Products for {industry.name}
        </h2>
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
            Custom Software &amp; CRM
          </Link>
          <Link
            href="/products"
            className="rounded-lg border border-[#263140] bg-[#090E18] px-4 py-2 text-xs font-semibold text-[#38BDF8] hover:border-[#38BDF8]"
          >
            Explore Software Products
          </Link>
        </div>
      </section>
    </div>
  );
}

