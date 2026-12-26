"use client";

import { useEffect, useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { NetlifyForm } from "@/components/forms/NetlifyForm";

export function FloatingEnquiry() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick enquiry form"
        className="fixed bottom-10 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#FF9D24] text-[#111827] shadow-xl shadow-[#FF9D24]/25 transition-transform hover:scale-105 hover:bg-[#ffb04d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] sm:bottom-12 sm:right-6"
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B16]/80 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#243044] bg-[#060B16] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2
                  id="quick-enquiry-title"
                  className="font-display text-xl font-bold text-[#F8FAFC]"
                >
                  Quick Enquiry
                </h2>
                <p className="text-xs text-[#A1ADBE]">
                  Send us a message and we&apos;ll reply within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close enquiry form"
                className="rounded-lg p-2 text-[#A1ADBE] hover:bg-[#101827] hover:text-[#F8FAFC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <NetlifyForm
              formName="contact-enquiry"
              submitLabel="Send Enquiry"
              fields={[
                { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Your name" },
                { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@company.com" },
                { name: "phone", label: "Phone / WhatsApp", type: "tel", placeholder: "+91 98765 43210" },
                { name: "company", label: "Company / Brand", type: "text", placeholder: "Acme Corp" },
                { name: "subject", label: "Subject", type: "text", required: true, placeholder: "Website / App / CRM Enquiry" },
                { name: "message", label: "Message", type: "textarea", required: true, placeholder: "Tell us about your project..." },
              ]}
            />
          </div>
        </div>
      )}
    </>
  );
}

