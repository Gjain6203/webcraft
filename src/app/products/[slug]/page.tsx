import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_URL, getProductBySlug, softwareProducts } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return softwareProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return buildMetadata({
    title: `${product.name} | Webcraft05 Products`,
    description: product.description,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: product.category,
    description: product.description,
    operatingSystem: "Web",
    url: `${SITE_URL}/products/${product.slug}`,
    publisher: {
      "@type": "Organization",
      name: "Webcraft05",
      url: SITE_URL,
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd data={softwareJsonLd} />
      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          { label: product.name, href: `/products/${product.slug}` },
        ]}
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            {product.category}
          </span>
          <span className="rounded-full border border-[#243044] bg-[#101827] px-3 py-0.5 text-xs font-medium text-[#FF9D24]">
            {product.status}
          </span>
        </div>
        <h1 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
          {product.name}
        </h1>
        <p className="text-lg leading-relaxed text-[#A1ADBE]">{product.overview}</p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-[#243044] bg-[#101827]/60 p-6">
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Included Modules
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {product.modules.map((mod) => (
              <li key={mod} className="flex items-start gap-2 text-sm text-[#A1ADBE]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{mod}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-[#243044] bg-[#101827]/60 p-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Supported Platforms &amp; Deployment
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.platforms.map((plat) => (
                <span
                  key={plat}
                  className="rounded-lg border border-[#243044] bg-[#060B16] px-3 py-1 text-xs font-medium text-[#F8FAFC]"
                >
                  {plat}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#243044] pt-4 sm:flex-row">
            <Link
              href="/consultation"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF9D24] px-5 py-3 text-sm font-semibold text-[#111827] hover:bg-[#ffb04d]"
            >
              Request Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/get-a-quote"
              className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#243044] bg-[#060B16] px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

