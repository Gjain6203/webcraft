import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms of Service for Webcraft.in.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms of Service", href: "/terms-of-service" }]} />
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
        Terms of Service
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
        <p>
          By accessing Webcraft.in, you agree to use this website for lawful purposes. All project engagements are governed by a separate Master Services Agreement (MSA) and Statement of Work (SOW).
        </p>
        <p>
          All content, code samples, and visual assets on this site are the intellectual property of Webcraft Digital Solutions unless otherwise stated.
        </p>
      </div>
    </div>
  );
}

