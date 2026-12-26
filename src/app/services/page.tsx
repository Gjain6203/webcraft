import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getServiceImage, services } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = buildMetadata({
  title: "Web Development, 3D & Full-Stack Services",
  description:
    "Explore Webcraft05 services: Next.js App Router development, interactive Three.js & WebGL, UI/UX motion design, headless e-commerce, and Node.js APIs.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />

      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Website, App &amp; Software Development Services
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          From sub-second Next.js marketing sites to interactive 3D product showcases and full-stack Node.js architectures.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const img = getServiceImage(service.slug);
          return (
            <div
              key={service.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#243044] bg-[#101827]/60"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060B16]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#A1ADBE]">{service.tagline}</p>
                  <ul className="mt-5 space-y-2">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#F8FAFC]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#243044] p-6 pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#060B16] border border-[#243044] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#FF9D24] hover:text-[#FF9D24]"
                >
                  View Service Details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <SeoContentBlock topic="Custom Web, 3D, CRM, SaaS & Mobile App Development" />
    </div>
  );
}

