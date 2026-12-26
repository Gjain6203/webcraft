"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPortfolioImage } from "@/data";
import type { Project } from "@/types";

interface PortfolioGridProps {
  projects: Project[];
}

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  const categories = [
    "All Projects",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filtered =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
              activeCategory === cat
                ? "border-[#FF9D24] bg-[#FF9D24]/15 text-[#FF9D24]"
                : "border-[#243044] bg-[#101827] text-[#A1ADBE] hover:text-[#F8FAFC]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {filtered.map((project) => {
          const img = getPortfolioImage(project.slug);
          return (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#243044] bg-[#101827]/60 transition-all hover:border-[#FF9D24]/60"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#060B16]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-[#060B16]/85 px-2 py-0.5 text-[10px] font-medium text-[#A1ADBE]">
                  Concept Preview
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1ADBE]">
                    <span className="font-semibold text-[#38BDF8]">{project.category}</span>
                    <span>{project.industry}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#FF9D24]">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1ADBE]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#243044] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#243044] bg-[#060B16] px-2.5 py-1 text-xs text-[#A1ADBE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#FF9D24]">
                    View Case Study <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

