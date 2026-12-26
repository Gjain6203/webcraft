import { Mail, MapPin, Clock } from "lucide-react";
import { contactInfo } from "@/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";
import { NetlifyForm } from "@/components/forms/NetlifyForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Webcraft05 for web development enquiries, project partnerships, or technical support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <h1 className="font-display text-4xl font-bold text-[#F8FAFC]">
            Contact Webcraft05
          </h1>
          <p className="text-base text-[#B8C2CE]">
            Tell us about your website, mobile app or business software requirements. Include the type of project, your main objective and any existing systems that need to be considered. We can use that information to discuss a suitable next step.
          </p>
          <p className="text-xs text-[#94A3B8]">
            Please do not include passwords, payment details or sensitive customer records in this enquiry.
          </p>

          <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 text-sm text-slate-300">
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-sky-400" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-white">
                {contactInfo.email}
              </a>
            </p>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>
                {contactInfo.city}, {contactInfo.country}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-sky-400" />
              <span>{contactInfo.workingHours}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <NetlifyForm
            formName="contact-enquiry"
            submitLabel="Send Message"
            fields={[
              { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Aarav Mehta" },
              { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@company.com" },
              { name: "phone", label: "Phone / WhatsApp", type: "tel", placeholder: "+91 98765 43210" },
              { name: "company", label: "Company / Brand", type: "text", placeholder: "Acme Corp" },
              { name: "subject", label: "Subject", type: "text", required: true, placeholder: "New Next.js Website" },
              { name: "message", label: "Message", type: "textarea", required: true, placeholder: "Tell us about your goals..." },
            ]}
          />
        </div>
      </div>

      <SeoContentBlock topic="Contact Webcraft05 for Web, CRM, SaaS & App Projects" />
    </div>
  );
}

