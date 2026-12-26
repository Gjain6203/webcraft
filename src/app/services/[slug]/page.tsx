import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_URL, getServiceBySlug, getServiceImage, services } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    keywords: service.seo.keywords,
    image: getServiceImage(service.slug).src,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "Webcraft.in",
      url: SITE_URL,
    },
    url: `${SITE_URL}/services/${service.slug}`,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={serviceJsonLd} />
      <Breadcrumbs
        items={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle, href: `/services/${service.slug}` },
        ]}
      />

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <h1 className="font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
            {service.title}
          </h1>
          <p className="text-xl text-[#38BDF8]">{service.tagline}</p>
          <p className="text-base leading-relaxed text-[#A1ADBE]">
            {service.description}
          </p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16] lg:col-span-5">
          <Image
            src={getServiceImage(service.slug).src}
            alt={getServiceImage(service.slug).alt}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-lg font-semibold text-white">Key Deliverables</h2>
          <ul className="mt-4 space-y-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Technology Stack</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400"
          >
            Request Quote for {service.shortTitle}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* SEO-Rich Overview & Process */}
      <section className="mt-12 space-y-6 rounded-2xl border border-slate-800 bg-slate-900/30 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-white">
          Why Choose Webcraft.in for {service.shortTitle}?
        </h2>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          At Webcraft.in (based in Jaipur, Rajasthan, serving clients across India and worldwide), we engineer {service.title.toLowerCase()} solutions built for speed, search engine visibility, and real business conversions. Every build follows clean TypeScript architecture, mobile-first responsive design, and Core Web Vitals best practices.
        </p>
        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <h3 className="text-sm font-semibold text-sky-400">1. Discovery & Architecture</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              We map your business goals, target keywords, and user flows before writing a single line of code.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <h3 className="text-sm font-semibold text-sky-400">2. Design & Engineering</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Clean, scalable code using modern frameworks, responsive layouts, and accessible UI components.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
            <h3 className="text-sm font-semibold text-sky-400">3. SEO & Edge Launch</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Deployed with canonical URLs, XML sitemaps, structured data, and fast global CDN delivery.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

