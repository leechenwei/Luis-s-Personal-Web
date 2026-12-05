"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ScrollReveal from "./ScrollReveal";
import { projects } from "@/data/projects";

const filters = [
  { key: "all", label: "all" },
  { key: "ai", label: "ai" },
  { key: "fullstack", label: "full-stack" },
  { key: "enterprise", label: "enterprise" },
] as const;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const live = projects.filter((p) => !p.retired);
  const retired = projects.filter((p) => p.retired);

  const filtered =
    activeFilter === "all"
      ? live
      : live.filter((p) => p.category === activeFilter);

  return (
    <div className="container mx-auto px-6 py-14 md:py-20 max-w-4xl">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="eyebrow">Projects · {live.length} systems</p>
        <div className="font-mono-ui text-[12px] flex gap-4">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`cursor-pointer transition-colors ${
                activeFilter === key
                  ? "text-[#2456F0] dark:text-[#7C97FF] underline underline-offset-4"
                  : "text-[#9CA3AF] dark:text-[#7A8194] hover:text-[#374151] dark:text-[#C3C8D4] dark:hover:text-[#C3C8D4]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 border-t border-[#1A1D23] dark:border-[#8B93A7]">
        {filtered.map((project) => (
          <ScrollReveal key={project.id}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>

      {retired.length > 0 && (
        <ScrollReveal>
          <div className="mt-10">
            <p className="eyebrow">Archive · {retired.length} retired systems</p>
            <div className="mt-2 border-t border-[#E5E4E0] dark:border-[#252A36]">
              {retired.map((p) => (
                <div
                  key={p.id}
                  id={`project-${p.id}`}
                  className="scroll-mt-24 flex items-baseline gap-3 py-2.5 border-b border-[#E5E4E0] dark:border-[#252A36]"
                >
                  <span className="font-mono-ui text-[11px] text-[#9CA3AF] dark:text-[#7A8194] shrink-0">
                    ◌
                  </span>
                  <span className="text-[13px] md:text-sm min-w-0">
                    <span className="font-semibold text-[#374151] dark:text-[#C3C8D4]">
                      {p.title}
                    </span>
                    <span className="text-[#6B7280] dark:text-[#9AA1B2]">
                      {" "}
                      — {p.tagline}
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 font-mono-ui text-[11px] text-[#9CA3AF] dark:text-[#7A8194]">
              Built, delivered, and since retired. Kept here for the record.
            </p>
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
