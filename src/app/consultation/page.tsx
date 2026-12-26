import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";
import { NetlifyForm } from "@/components/forms/NetlifyForm";

export const metadata = buildMetadata({
  title: "Book a Free Consultation",
  description:
    "Schedule a free 30-minute technical & design consultation with Webcraft05.",
  path: "/consultation",
});

export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Free Consultation", href: "/consultation" }]} />

      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-[#F8FAFC]">
          Book a Project Consultation
        </h1>
        <p className="mt-3 text-base text-[#B8C2CE]">
          Use this form to discuss your idea, review an existing website or request a demonstration of a listed software product. Describe what you want to achieve and which areas you would like to explore.
        </p>
        <p className="mt-2 text-xs text-[#94A3B8]">
          A consultation request is not a confirmed booking until we have agreed on the details.
        </p>
      </div>

      <NetlifyForm
        formName="consultation-request"
        submitLabel="Book Free Consultation"
        initialValues={
          params.product
            ? {
                topic: "Software Product Demo",
                message: `Requesting a demo for: ${params.product}`,
              }
            : {}
        }
        fields={[
          { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Your name" },
          { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@company.com" },
          { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, placeholder: "+91 98765 43210" },
          { name: "company", label: "Company / Startup", type: "text", placeholder: "Your organization" },
          { name: "preferredDate", label: "Preferred Date", type: "date", required: true },
          {
            name: "preferredTime",
            label: "Preferred Time (IST)",
            type: "select",
            required: true,
            options: ["10:00 AM – 12:00 PM", "12:00 PM – 3:00 PM", "3:00 PM – 6:00 PM", "6:00 PM – 7:30 PM"],
          },
          {
            name: "topic",
            label: "Consultation Topic",
            type: "select",
            required: true,
            options: [
              "Website Development",
              "Website Redesign",
              "Interactive 3D Website",
              "Mobile App Development",
              "CRM & ERP Development",
              "Custom Software Development",
              "Software Product Demo",
              "E-commerce Development",
              "SEO & Performance",
              "Other Requirements",
            ],
          },
          { name: "message", label: "Anything we should prepare?", type: "textarea", placeholder: "Share your current URL or key questions..." },
        ]}
      />

      <SeoContentBlock topic="Free Technical & SEO Consultation for Your Digital Product" />
    </div>
  );
}

