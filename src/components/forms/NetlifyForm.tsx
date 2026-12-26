"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, Send } from "lucide-react";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

export type NetlifyFormName =
  | "contact-enquiry"
  | "project-enquiry"
  | "quote-request"
  | "consultation-request"
  | "website-audit";

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "date";
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

interface NetlifyFormProps {
  formName: NetlifyFormName;
  submitLabel: string;
  fields: FormField[];
  initialValues?: Record<string, string>;
}

export function NetlifyForm({
  formName,
  submitLabel,
  fields,
  initialValues = {},
}: NetlifyFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [botField, setBotField] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Client-side validation
    for (const field of fields) {
      if (field.required && !values[field.name]?.trim()) {
        setError(`Please fill in "${field.label}".`);
        return;
      }
      if (field.type === "email" && values[field.name]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(values[field.name])) {
          setError("Please enter a valid email address.");
          return;
        }
      }
    }

    setLoading(true);
    try {
      const body = new URLSearchParams();
      body.append("form-name", formName);
      body.append("bot-field", botField);
      for (const field of fields) {
        body.append(field.name, values[field.name] || "");
      }

      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }

      // Only track & redirect to thank-you page on confirmed successful submission
      const eventMap: Record<NetlifyFormName, string> = {
        "contact-enquiry": "contact_form_submit",
        "project-enquiry": "contact_form_submit",
        "quote-request": "quote_form_submit",
        "consultation-request": "consultation_form_submit",
        "website-audit": "website_audit_submit",
      };
      trackEvent(eventMap[formName]);
      router.push(`/thank-you?type=${encodeURIComponent(formName)}`);
    } catch {
      setError(
        "We could not submit your enquiry right now. Please try again or email us directly at jaingau6203@gmail.com."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      name={formName}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
    >
      <input type="hidden" name="form-name" value={formName} />

      {/* Honeypot field for spam protection */}
      <p className="hidden" aria-hidden="true">
        <label>
          Don&apos;t fill this out if you&apos;re human:{" "}
          <input
            name="bot-field"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const isFullWidth = field.type === "textarea";
          return (
            <div
              key={field.name}
              className={isFullWidth ? "sm:col-span-2" : ""}
            >
              <label
                htmlFor={`${formName}-${field.name}`}
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                {field.label}
                {field.required && <span className="ml-1 text-sky-400">*</span>}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  id={`${formName}-${field.name}`}
                  name={field.name}
                  rows={4}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={values[field.name] || ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-500 focus:outline-none"
                />
              ) : field.type === "select" ? (
                <select
                  id={`${formName}-${field.name}`}
                  name={field.name}
                  required={field.required}
                  value={values[field.name] || ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white transition-colors focus:border-sky-500 focus:outline-none"
                >
                  <option value="">Select an option...</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={`${formName}-${field.name}`}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={values[field.name] || ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-500 focus:outline-none"
                />
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-all hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}

