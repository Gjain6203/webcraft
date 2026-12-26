import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for Webcraft.in.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
        <p>
          Webcraft.in respects your privacy. Information submitted through our contact, quote, or consultation forms is used solely to respond to your enquiry and deliver requested services.
        </p>
        <p>
          We do not sell or rent your personal information to third parties. Form submissions are processed securely via Netlify Forms with HTTPS encryption.
        </p>
        <p>
          For privacy-related questions, contact us at hello@webcraft.in.
        </p>
      </div>
    </div>
  );
}

