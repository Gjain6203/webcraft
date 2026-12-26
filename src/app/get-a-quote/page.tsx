import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";
import { NetlifyForm } from "@/components/forms/NetlifyForm";

export const metadata = buildMetadata({
  title: "Get a Project Quote",
  description:
    "Request a tailored project estimate for Next.js development, 3D WebGL experiences, or full-stack applications.",
  path: "/get-a-quote",
});

export default async function GetAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ projectType?: string; budget?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Get a Quote", href: "/get-a-quote" }]} />

      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-[#F8FAFC]">
          Request a Project Quote
        </h1>
        <p className="mt-3 text-base text-[#B8C2CE]">
          Share the scope of the project you have in mind. Useful details include the required pages or modules, target users, integrations, timeline and whether an existing website or application needs to be updated.
        </p>
        <p className="mt-2 text-xs text-[#94A3B8]">
          An initial quote depends on the agreed requirements. Additional functionality or changes may affect the final scope.
        </p>
      </div>

      <NetlifyForm
        formName="quote-request"
        submitLabel="Request Quote"
        initialValues={{
          ...(params.projectType ? { projectType: params.projectType } : {}),
          ...(params.budget ? { budget: params.budget } : {}),
        }}
        fields={[
          { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Your name" },
          { name: "email", label: "Work Email", type: "email", required: true, placeholder: "you@company.com" },
          { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "+91 98765 43210" },
          { name: "company", label: "Company Name", type: "text", placeholder: "Your company" },
          {
            name: "projectType",
            label: "Project Type",
            type: "text",
            required: true,
            placeholder: "e.g., Next.js Website, Hospital Portal, 3D Web App",
          },
          {
            name: "budget",
            label: "Estimated Budget",
            type: "text",
            required: true,
            placeholder: "e.g., ₹50,000 – ₹1,00,000 or $1,000",
          },
          { name: "message", label: "Project Details", type: "textarea", required: true, placeholder: "Describe your goals, target audience, and references..." },
        ]}
      />

      <SeoContentBlock topic="Transparent Project Estimates for Websites, CRMs & Apps" />
    </div>
  );
}

