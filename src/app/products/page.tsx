import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getProductImage, softwareProducts } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Software Products — CRM, ERP & SaaS Solutions",
  description:
    "Explore Webcraft05 software products: FleetPro Transport Management, School CRM & ERP, Task Management, Real Estate CRM, Employee Tracker, and Billing Software.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Products", href: "/products" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
          Webcraft Products
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          Business Software Products
        </h1>
        <p className="mt-4 text-lg text-[#B8C2CE]">
          Explore software for transport operations, school administration, employee time records, task management, property enquiries and billing. Review each product&apos;s current availability and request a demonstration or register interest to discuss your requirements.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {softwareProducts.map((product) => {
          const img = getProductImage(product.slug);
          return (
            <div
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#243044] bg-[#101827]/60"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-[#060B16]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-[#060B16]/85 px-2 py-0.5 text-[10px] font-medium text-[#A1ADBE]">
                    Concept Preview
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#38BDF8]">
                      {product.category}
                    </span>
                    <span className="rounded-full border border-[#243044] bg-[#060B16] px-2.5 py-0.5 text-[11px] font-medium text-[#FF9D24]">
                      {product.status}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold text-[#F8FAFC]">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#A1ADBE]">{product.description}</p>
                  <ul className="mt-5 space-y-2">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-[#F8FAFC]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#243044] p-6 pt-4">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#243044] bg-[#060B16] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#FF9D24] hover:text-[#FF9D24]"
                >
                  Explore Product <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

