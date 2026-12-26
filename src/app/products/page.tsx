import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { softwareProducts } from "@/data";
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
          Business-Ready Software &amp; SaaS Platforms
        </h1>
        <p className="mt-4 text-lg text-[#A1ADBE]">
          Customizable CRM, ERP, and operations software built for transport fleets, schools, real estate teams, and growing SMEs.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {softwareProducts.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-[#243044] bg-[#101827]/60 p-6"
          >
            <div>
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

            <div className="mt-6 border-t border-[#243044] pt-4">
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#060B16] border border-[#243044] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#FF9D24] hover:text-[#FF9D24]"
              >
                Explore Product <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

