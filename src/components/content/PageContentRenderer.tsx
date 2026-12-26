import Link from "next/link";
import { CheckCircle2, ExternalLink } from "lucide-react";
import type { ContentFaq, ContentSection } from "@/data/webcraft-page-content";

interface PageContentRendererProps {
  sections: ContentSection[];
  faqs?: ContentFaq[];
  relatedRoutes?: string[];
}

export function PageContentRenderer({
  sections,
  faqs = [],
  relatedRoutes = [],
}: PageContentRendererProps) {
  return (
    <div className="mt-10 space-y-8">
      {sections.map((section) => (
        <section
          key={section.heading}
          className="rounded-2xl border border-[#263140] bg-[#101722]/60 p-6 sm:p-8"
        >
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
            {section.heading}
          </h2>
          <div className="mt-3 space-y-4">
            {section.blocks.map((block, idx) => {
              if (block.kind === "paragraph") {
                return (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-[#B8C2CE] sm:text-base"
                  >
                    {block.text}
                  </p>
                );
              }
              if (block.kind === "list") {
                return (
                  <ul key={idx} className="space-y-2">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#B8C2CE]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-sm">
                  <a
                    href={block.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:underline"
                  >
                    {block.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </p>
              );
            })}
          </div>
        </section>
      ))}

      {faqs.length > 0 && (
        <section className="rounded-2xl border border-[#263140] bg-[#101722]/40 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="border-b border-[#263140] pb-4 last:border-b-0 last:pb-0"
              >
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B8C2CE]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {relatedRoutes.length > 0 && (
        <section className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Related:
          </span>
          {relatedRoutes.map((route) => (
            <Link
              key={route}
              href={route}
              className="rounded-lg border border-[#263140] bg-[#101722] px-4 py-2 text-xs font-semibold text-[#38BDF8] hover:border-[#38BDF8]"
            >
              {route.replace(/^\/(services|products|industries)\//, "").replace(/-/g, " ")}
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}

