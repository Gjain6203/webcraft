import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = buildMetadata({
  title: "Web Development, 3D & Full-Stack Services",
  description:
    "Explore Webcraft.in services: Next.js App Router development, interactive Three.js & WebGL, UI/UX motion design, headless e-commerce, and Node.js APIs.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Our Engineering & Design Services
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          From sub-second Next.js marketing sites to interactive 3D product showcases and full-stack Node.js architectures.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
          >
            <div>
              <h2 className="text-xl font-semibold text-white">{service.title}</h2>
              <p className="mt-2 text-sm text-slate-400">{service.tagline}</p>
              <ul className="mt-5 space-y-2">
                {service.deliverables.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-4">
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-500 hover:text-slate-950"
              >
                View Service Details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <SeoContentBlock topic="Custom Web, 3D, CRM, SaaS & Mobile App Development" />
    </div>
  );
}

