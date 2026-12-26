import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_URL, getProductBySlug, getProductImage, softwareProducts } from "@/data";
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
    image: getProductImage(product.slug).src,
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

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
              {product.category}
            </span>
            <span className="rounded-full border border-[#243044] bg-[#101827] px-3 py-0.5 text-xs font-medium text-[#FF9D24]">
              {product.status}
            </span>
            <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
          <h1 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
            {product.name}
          </h1>
          <p className="text-lg leading-relaxed text-[#A1ADBE]">{product.overview}</p>
          <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16] lg:col-span-6">
          <Image
            src={getProductImage(product.slug).src}
            alt={getProductImage(product.slug).alt}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
            priority
          />
          <span className="absolute left-3 top-3 rounded-md bg-[#060B16]/85 px-2 py-0.5 text-[10px] font-medium text-[#A1ADBE]">
            Concept Preview
          </span>
          <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
        <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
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
          <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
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
              <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
            <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>

          <div className="flex flex-col gap-3 border-t border-[#243044] pt-4 sm:flex-row">
            <Link
              href={`/consultation?product=${encodeURIComponent(product.name)}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF9D24] px-5 py-3 text-sm font-semibold text-[#111827] hover:bg-[#ffb04d]"
            >
              Request Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/get-a-quote?projectType=${encodeURIComponent(product.name)}`}
              className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#243044] bg-[#060B16] px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]"
            >
              Contact Sales
            </Link>
            <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
          <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
        <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
      <section className="mt-10 rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          How {product.name} Helps Your Business
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B8C2CE]">
          {product.name} is designed for {product.category.toLowerCase()} teams looking to replace manual spreadsheets and disconnected follow-ups with a structured, easy-to-use system. Every module is built around practical daily workflows, role-based access, and clear operational visibility.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#FF9F24]">Customization &amp; Deployment</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              We customize modules, branding, and user roles to match your organization&apos;s exact workflow before deployment.
            </p>
          </div>
          <div className="rounded-xl border border-[#263140] bg-[#090E18] p-4">
            <h3 className="text-sm font-semibold text-[#38BDF8]">Training &amp; Ongoing Support</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B8C2CE]">
              Includes team onboarding, documentation, and ongoing technical support as your business grows.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

