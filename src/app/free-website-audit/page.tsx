import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { NetlifyForm } from "@/components/forms/NetlifyForm";

export const metadata = buildMetadata({
  title: "Free Manual Website Audit",
  description:
    "Request a free manual website audit covering design, mobile usability, performance, technical SEO, and lead generation.",
  path: "/free-website-audit",
});

export default function FreeWebsiteAuditPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Free Website Audit", href: "/free-website-audit" }]}
      />

      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
          Manual Audit Request
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#F8FAFC]">
          Request a Free Website Audit
        </h1>
        <p className="mt-3 text-base text-[#A1ADBE]">
          Share your website URL and primary concern. Our engineering &amp; SEO team will manually review your site and send actionable recommendations.
        </p>
      </div>

      <NetlifyForm
        formName="website-audit"
        submitLabel="Request Free Audit"
        fields={[
          { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Your name" },
          { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@company.com" },
          { name: "company", label: "Company Name", type: "text", placeholder: "Your company" },
          { name: "websiteUrl", label: "Website URL", type: "text", required: true, placeholder: "https://yourwebsite.com" },
          { name: "phone", label: "Phone (Optional)", type: "tel", placeholder: "+91 98765 43210" },
          {
            name: "concern",
            label: "Primary Concern",
            type: "select",
            required: true,
            options: [
              "Website Design",
              "Mobile Usability",
              "Performance & Speed",
              "Technical SEO",
              "Lead Generation",
              "Accessibility",
            ],
          },
          { name: "message", label: "Additional Information", type: "textarea", placeholder: "Anything specific you want us to check?" },
        ]}
      />
    </div>
  );
}

