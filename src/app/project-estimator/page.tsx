import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ProjectEstimator } from "@/components/forms/ProjectEstimator";

export const metadata = buildMetadata({
  title: "Interactive Project Cost Estimator",
  description:
    "Estimate your website, 3D experience, CRM, SaaS, or mobile app project scope and illustrative budget with Webcraft05.",
  path: "/project-estimator",
});

export default function ProjectEstimatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Project Estimator", href: "/project-estimator" }]}
      />

      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
          Cost Estimator
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#F8FAFC]">
          Interactive Project Cost Estimator
        </h1>
        <p className="mt-3 text-base text-[#A1ADBE]">
          Select your project type, scope, and features to get an illustrative budget range, then request a tailored quotation.
        </p>
      </div>

      <ProjectEstimator />
    </div>
  );
}

