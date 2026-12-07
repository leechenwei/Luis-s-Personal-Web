import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  const live = projects.filter((p) => !p.retired);
  const retired = projects.filter((p) => p.retired);

  return (
    <div className="container mx-auto px-6 py-14 md:py-20 max-w-4xl">
      <h2 className="section-title">Projects</h2>
      <p className="mt-1 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
        {live.length} projects ·{" "}
        <span className="text-[#0E7C66] dark:text-[#37D3A8]">● running now</span> · ◐ built, not hosted
      </p>

      <div className="mt-3 border-t border-[#1A1D23] dark:border-[#8B93A7]">
        {live.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {retired.length > 0 && (
          <div className="mt-12">
            <h3 className="section-title">Archive</h3>
            <div className="mt-2 border-t border-[#E5E4E0] dark:border-[#252A36]">
              {retired.map((p) => (
                <div
                  key={p.id}
                  id={`project-${p.id}`}
                  className="scroll-mt-24 flex items-baseline gap-3 py-2.5 border-b border-[#E5E4E0] dark:border-[#252A36]"
                >
                  <span className="font-mono-ui text-[12px] text-[#6B7280] dark:text-[#7A8194] shrink-0">
                    ◌
                  </span>
                  <span className="text-[13px] md:text-sm min-w-0">
                    <span className="font-semibold text-[#374151] dark:text-[#C3C8D4]">
                      {p.title}
                    </span>
                    <span className="text-[#6B7280] dark:text-[#9AA1B2]">
                      {": "}
                      {p.tagline}
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#7A8194]">
              Built, delivered, and since retired. Kept here for the record.
            </p>
          </div>
      )}
    </div>
  );
}
