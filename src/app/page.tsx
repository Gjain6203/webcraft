import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  blogPosts,
  companyInfo,
  contactInfo,
  faqs,
  industries,
  projects,
  services,
  softwareProducts,
  techStackCategories,
} from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Hero3DWrapper } from "@/components/three/Hero3DWrapper";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata = buildMetadata({
  title: "Webcraft05 | Digital Experiences. Built for Business Growth.",
  description:
    "We design and develop premium websites, interactive 3D experiences, CRM/SaaS platforms, and mobile apps that help ambitious businesses grow.",
  path: "/",
});

const trustIndicators = [
  "Custom-built solutions",
  "Mobile-first development",
  "SEO-friendly architecture",
  "Transparent development process",
  "Post-launch support",
];

const processSteps = [
  { step: "01", title: "Discovery & Requirements", desc: "Aligning on business goals, target audience, and scope." },
  { step: "02", title: "Research & Strategy", desc: "Information architecture, keyword mapping, and technical planning." },
  { step: "03", title: "UI/UX Design", desc: "Editorial layouts, responsive wireframes, and interactive prototypes." },
  { step: "04", title: "Development", desc: "Clean Next.js, TypeScript, 3D, or full-stack engineering." },
  { step: "05", title: "Testing & Optimization", desc: "Core Web Vitals, cross-device QA, and accessibility checks." },
  { step: "06", title: "Deployment", desc: "Zero-downtime launch on Netlify or cloud infrastructure." },
  { step: "07", title: "Support & Maintenance", desc: "Ongoing updates, monitoring, and feature iterations." },
];

export default function HomePage() {
  const featuredServices = services.slice(0, 6);
  const featuredProjects = projects.slice(0, 4);
  const latestPosts = [...blogPosts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 3);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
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

      {/* 1. Cinematic Hero */}
      <section
        id="hero-3d"
        className="relative border-b border-[#243044] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#101827] via-[#060B16] to-[#060B16]"
      >
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#243044] bg-[#101827] px-3.5 py-1.5 text-xs font-medium text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9D24]" />
              Websites • Interactive 3D • CRM &amp; SaaS • Mobile Apps
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[64px]">
              Digital Experiences. Built for Business Growth.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#A1ADBE] sm:text-lg">
              We design and develop premium websites, interactive 3D experiences and custom software that help ambitious businesses grow.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF9D24] px-6 py-3.5 text-sm font-semibold text-[#111827] transition-all hover:bg-[#ffb04d]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-[#243044] bg-[#101827] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all hover:border-[#38BDF8]/60"
              >
                Explore Our Work
              </Link>
            </div>
          </div>

          <div className="h-[260px] w-full sm:h-[360px] lg:col-span-5 lg:h-[440px]">
            <Hero3DWrapper />
          </div>
        </div>

        {/* 2. Trust & Credibility Strip */}
        <div className="border-t border-[#243044] bg-[#101827]/50">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
            {trustIndicators.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#F8FAFC]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF9D24]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Services */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
              Our Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              Solutions Built for Modern Businesses
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
          >
            View all 13 services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, idx) => (
            <FadeIn key={service.slug} delay={idx * 0.05}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#243044] bg-[#101827]/70 p-7 transition-all hover:border-[#38BDF8]/60"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#060B16] text-[#38BDF8]">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1ADBE]">
                    {service.tagline}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-end border-t border-[#243044] pt-4 text-xs font-semibold text-[#FF9D24]">
                  Explore Service →
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 4. Featured Work */}
      <section className="border-y border-[#243044] bg-[#101827]/40">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
                Featured Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl lg:text-5xl">
                Selected Case Studies
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
            >
              Explore all 7 projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <FadeIn key={project.slug} delay={idx * 0.05}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#243044] bg-[#060B16] p-7 transition-all hover:border-[#FF9D24]/60"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#38BDF8]">{project.category}</span>
                      <span className="text-[#A1ADBE]">{project.industry}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#FF9D24]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1ADBE]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#243044] pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#243044] bg-[#101827] px-2.5 py-1 text-xs text-[#A1ADBE]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#FF9D24]">
                      Case Study →
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Agency Showreel */}
      <section className="mx-auto max-w-[1360px] px-4 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
            Agency Showreel
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Websites, 3D Experiences &amp; Custom Software in Motion
          </h2>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16]">
          <video
            className="aspect-video w-full object-cover"
            controls
            playsInline
            preload="none"
            poster="/images/hero/hero-digital-experience.webp"
          >
            <source src="/videos/showreel/webcraft-showreel.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* 5. Software Products */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
            Software Products
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            Business-Ready CRM &amp; SaaS Platforms
          </h2>
          <p className="mt-3 text-base text-[#A1ADBE]">
            Proven software architectures we customize and deploy for transport fleets, schools, real estate teams, and SMEs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {softwareProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-[#243044] bg-[#101827]/60 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#38BDF8]">{product.category}</span>
                  <span className="rounded-full border border-[#243044] bg-[#060B16] px-2.5 py-0.5 text-[11px] font-medium text-[#FF9D24]">
                    {product.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F8FAFC]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1ADBE]">
                  {product.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-[#F8FAFC]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex gap-3 border-t border-[#243044] pt-4">
                <Link
                  href="/consultation"
                  className="flex-1 rounded-lg bg-[#FF9D24] px-3 py-2 text-center text-xs font-semibold text-[#111827] hover:bg-[#ffb04d]"
                >
                  Request Demo
                </Link>
                <Link
                  href="/get-a-quote"
                  className="flex-1 rounded-lg border border-[#243044] bg-[#060B16] px-3 py-2 text-center text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8]"
                >
                  Discuss Requirements
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Industries */}
      <section className="border-t border-[#243044] bg-[#101827]/30">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
                Industries
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Tailored Platforms by Sector
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
            >
              All industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {industries.slice(0, 3).map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="rounded-2xl border border-[#243044] bg-[#060B16] p-6 transition-all hover:border-[#38BDF8]/60"
              >
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm text-[#A1ADBE]">{industry.tagline}</p>
                <span className="mt-4 inline-block text-xs font-semibold text-[#FF9D24]">
                  View Solutions →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Webcraft05 (Balanced Light Editorial Section) */}
      <section className="bg-[#F5F5F1] text-[#111827]">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#d97706]">
              Why Webcraft05
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#111827] sm:text-4xl lg:text-5xl">
              Built for Clarity, Speed &amp; Long-Term Reliability
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {companyInfo.values.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-300/80 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-semibold text-[#111827]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Development Process */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
            Our Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            From Idea to Production in 7 Clear Steps
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#243044] bg-[#101827]/60 p-6"
            >
              <span className="font-display text-2xl font-bold text-[#FF9D24]">
                {item.step}
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1ADBE]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Technology Stack */}
      <section className="border-t border-[#243044] bg-[#101827]/40">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
              Technology Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Full-Stack, Mobile &amp; Modern 3D Capabilities
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {techStackCategories.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-[#243044] bg-[#060B16] p-6"
              >
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-[#F8FAFC]">
                  {group.category.includes("Mobile") ? (
                    <Smartphone className="h-4 w-4 text-[#38BDF8]" />
                  ) : (
                    <Code2 className="h-4 w-4 text-[#FF9D24]" />
                  )}
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#243044] bg-[#101827] px-3 py-1.5 text-xs font-medium text-[#A1ADBE]"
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

      {/* 11. Latest Insights */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
              Latest Insights
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Engineering &amp; Growth Articles
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
          >
            Read all articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#243044] bg-[#101827]/60 p-6 transition-all hover:border-[#38BDF8]/60"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#A1ADBE]">
                  <span className="font-semibold text-[#38BDF8]">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#FF9D24]">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1ADBE]">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-5 border-t border-[#243044] pt-3 text-xs font-semibold text-[#FF9D24]">
                Read Article →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 12. FAQs */}
      <section className="border-t border-[#243044] bg-[#101827]/30">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
              Support &amp; Answers
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* 13. Final CTA */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="rounded-3xl border border-[#243044] bg-[#101827] p-8 text-center sm:p-14">
          <h2 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            Have a Project in Mind? Let&apos;s Build It.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#A1ADBE]">
            Start with a free 30-minute technical consultation or request a custom project quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-quote"
              className="rounded-xl bg-[#FF9D24] px-6 py-3.5 text-sm font-semibold text-[#111827] hover:bg-[#ffb04d]"
            >
              Start a Project
            </Link>
            <Link
              href="/consultation"
              className="rounded-xl border border-[#243044] bg-[#060B16] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]"
            >
              Free Consultation
            </Link>
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#243044] bg-[#060B16] px-6 py-3.5 text-sm font-semibold text-[#38BDF8] hover:border-[#38BDF8]"
            >
              <Mail className="h-4 w-4" />
              {contactInfo.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
