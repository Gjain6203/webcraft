"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const projectTypes = [
  { id: "business-website", label: "Business Website", base: 35000 },
  { id: "ecommerce", label: "E-Commerce Website", base: 75000 },
  { id: "3d-website", label: "3D Interactive Website", base: 85000 },
  { id: "crm-erp", label: "CRM / ERP Software", base: 120000 },
  { id: "saas", label: "SaaS Product", base: 150000 },
  { id: "mobile-app", label: "Mobile Application", base: 130000 },
];

const sizes = [
  { id: "basic", label: "Basic", multiplier: 1.0 },
  { id: "standard", label: "Standard", multiplier: 1.35 },
  { id: "advanced", label: "Advanced", multiplier: 1.75 },
  { id: "enterprise", label: "Enterprise", multiplier: 2.3 },
];

const featureOptions = [
  { id: "3d-animations", label: "3D Animations", add: 25000 },
  { id: "cms", label: "CMS / Content Admin", add: 20000 },
  { id: "dashboard", label: "Admin Dashboard", add: 30000 },
  { id: "auth", label: "User Authentication", add: 15000 },
  { id: "payments", label: "Payment Gateway", add: 15000 },
  { id: "api", label: "REST API Integration", add: 20000 },
  { id: "seo", label: "Technical SEO Setup", add: 12000 },
  { id: "maintenance", label: "Post-Launch Maintenance", add: 15000 },
];

export function ProjectEstimator() {
  const [selectedType, setSelectedType] = useState(projectTypes[0].id);
  const [selectedSize, setSelectedSize] = useState(sizes[1].id);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["seo"]);
  const [timeline, setTimeline] = useState("1 – 2 Months");

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const basePrice = projectTypes.find((t) => t.id === selectedType)?.base ?? 35000;
  const multiplier = sizes.find((s) => s.id === selectedSize)?.multiplier ?? 1;
  const featuresCost = selectedFeatures.reduce((sum, id) => {
    const f = featureOptions.find((opt) => opt.id === id);
    return sum + (f?.add ?? 0);
  }, 0);

  const estimatedMin = Math.round((basePrice * multiplier + featuresCost) / 5000) * 5000;
  const estimatedMax = Math.round((estimatedMin * 1.25) / 5000) * 5000;

  return (
    <div className="space-y-8 rounded-2xl border border-[#243044] bg-[#101827]/60 p-6 sm:p-8">
      {/* Step 1 */}
      <div>
        <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
          1. Select Project Type
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projectTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setSelectedType(type.id)}
              className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                selectedType === type.id
                  ? "border-[#FF9D24] bg-[#FF9D24]/15 text-[#FF9D24]"
                  : "border-[#243044] bg-[#060B16] text-[#A1ADBE] hover:text-[#F8FAFC]"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Step 2 */}
      <div>
        <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
          2. Project Scope &amp; Size
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {sizes.map((size) => (
            <button
              key={size.id}
              type="button"
              onClick={() => setSelectedSize(size.id)}
              className={`rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                selectedSize === size.id
                  ? "border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]"
                  : "border-[#243044] bg-[#060B16] text-[#A1ADBE] hover:text-[#F8FAFC]"
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Step 3 */}
      <div>
        <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
          3. Required Features
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featureOptions.map((feat) => {
            const active = selectedFeatures.includes(feat.id);
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => toggleFeature(feat.id)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-medium transition-colors ${
                  active
                    ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#F8FAFC]"
                    : "border-[#243044] bg-[#060B16] text-[#A1ADBE]"
                }`}
              >
                <span>{feat.label}</span>
                {active && <Check className="h-4 w-4 text-[#38BDF8]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 4 */}
      <div>
        <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
          4. Target Timeline
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {["2 – 4 Weeks", "1 – 2 Months", "3+ Months", "Flexible"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTimeline(t)}
              className={`rounded-xl border px-4 py-2.5 text-xs font-medium transition-colors ${
                timeline === t
                  ? "border-[#FF9D24] bg-[#FF9D24]/15 text-[#FF9D24]"
                  : "border-[#243044] bg-[#060B16] text-[#A1ADBE]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#243044] bg-[#060B16] p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#A1ADBE]">
            Illustrative Estimate Range
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-[#FF9D24] sm:text-3xl">
            ₹{estimatedMin.toLocaleString("en-IN")} – ₹{estimatedMax.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-[#A1ADBE]">
            Timeline: {timeline} • Final quotation depends on exact requirements.
          </p>
        </div>
        <Link
          href={`/get-a-quote?projectType=${encodeURIComponent(
            projectTypes.find((t) => t.id === selectedType)?.label ?? ""
          )}&budget=${encodeURIComponent(
            `₹${estimatedMin.toLocaleString("en-IN")} – ₹${estimatedMax.toLocaleString("en-IN")}`
          )}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF9D24] px-6 py-3.5 text-sm font-semibold text-[#111827] hover:bg-[#ffb04d]"
        >
          Request Detailed Quotation <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

