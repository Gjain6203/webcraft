import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import {
  companyInfo,
  faqs,
  industries,
  projects,
  services,
  techStackCategories,
} from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Hero3DWrapper } from "@/components/three/Hero3DWrapper";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: `${companyInfo.name} | ${companyInfo.tagline}`,
  description: companyInfo.description,
  path: "/",
});

export default function HomePage() {
  const featuredServices = services.filter((s) => s.featured);
  const featuredProjects = projects.filter((p) => p.featured);
  const featuredIndustries = industries.filter((i) => i.featured);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.slice(0, 4).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="overflow-hidden">
      <JsonLd data={faqJsonLd} />
      {/* Hero Section */}
      <section
        id="hero-3d"
        className="relative border-b border-slate-800/80 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#08204a] via-[#030b1b] to-[#030b1b]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              Next.js App Router • Three.js • Netlify Edge
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {companyInfo.tagline}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {companyInfo.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:bg-amber-400"
              >
                Get a Project Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800"
              >
                Book Free Consultation
              </Link>
            </div>
          </div>

          <div className="h-[260px] w-full sm:h-[360px] lg:col-span-5 lg:h-[440px]">
            <Hero3DWrapper />
          </div>
        </div>

        {/* Stats Strip */}
        <div className="border-t border-slate-800/80 bg-slate-950/60">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
            {companyInfo.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <GsapReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Engineering Services Built for Growth
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300"
            >
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </GsapReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredServices.map((service, idx) => (
            <FadeIn key={service.slug} delay={idx * 0.08}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-sky-500/50 hover:bg-slate-900/80"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-sky-300">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.tagline}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-end border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                  <span className="font-semibold text-sky-400">
                    Explore →
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="border-y border-slate-800/80 bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Case Studies & Outcomes
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300"
            >
              Explore all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <FadeIn key={project.slug} delay={idx * 0.08}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-6 transition-all hover:border-sky-500/50"
                >
                  <div>
                    <span className="text-xs font-medium text-sky-400">
                      {project.category}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-white group-hover:text-sky-300">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Industries
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Tailored Platforms by Sector
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300"
          >
            All industries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredIndustries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-sky-500/50"
            >
              <h3 className="text-lg font-semibold text-white">{industry.name}</h3>
              <p className="mt-2 text-sm text-slate-400">{industry.tagline}</p>
              <div className="mt-5 flex gap-6 border-t border-slate-800/80 pt-4">
                {industry.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-lg font-bold text-sky-400">{m.value}</p>
                    <p className="text-xs text-slate-500">{m.label}</p>
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="border-t border-slate-800/80 bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Technology Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Full-Stack, Mobile & Modern 3D Capabilities
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {techStackCategories.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
              >
                <h3 className="text-base font-semibold text-white">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-700/80 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-800/80 bg-slate-900/20">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-10 space-y-4">
            {faqs.slice(0, 4).map((faq) => (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6"
              >
                <h3 className="flex items-start gap-2.5 text-base font-semibold text-white">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  {faq.question}
                </h3>
                <p className="mt-2.5 pl-7 text-sm leading-relaxed text-slate-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-sky-950/50 via-slate-900 to-indigo-950/40 p-8 text-center sm:p-14">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Ready to Launch Your Next Digital Product?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Start with a free 30-minute technical consultation or request a detailed project quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-quote"
              className="rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
            >
              Get a Quote
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
