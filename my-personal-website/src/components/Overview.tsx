import Image from "next/image";
import Link from "next/link";
import { FileText, MessageCircle, ChevronDown, Gamepad2, NotebookPen } from "lucide-react";
import { personalInfo } from "@/data/projects";

/* The 10-second recruiter view: first page of the dossier. */

const a = "text-[#2456F0] dark:text-[#7C97FF] underline underline-offset-[3px] decoration-[#2456F0]/30 dark:decoration-[#7C97FF]/40 hover:decoration-[#2456F0] dark:hover:decoration-[#7C97FF]";

const FLAGSHIPS = [
  {
    title: "Self-Evaluating Agentic RAG",
    line: "a chatbot that scores its own answers after every change I make (Hit@k, MRR)",
    anchor: "/projects/agentic-rag",
    cta: { label: "open live demo ↗", href: "https://chenwei-rag.streamlit.app/", external: true },
  },
  {
    title: "Task-oriented Dialogue System",
    line: "a multi-turn booking assistant that sends hard questions to an LLM: 86.8% intent F1, 86.7% task completion",
    anchor: "#project-dialogue-system-fyp",
    cta: { label: "jump to project ↓", href: "#project-dialogue-system-fyp", external: false },
  },
  {
    title: "Manufacturing Resource Planning",
    line: "a steel shop floor where QR scans drive coil cutting and first-in-first-out stock costing",
    anchor: "#project-manufacturing-erp",
    cta: { label: "jump to project ↓", href: "#project-manufacturing-erp", external: false },
  },
];

const JUMP = [
  ["#about", "about"],
  ["#experience", "experience"],
  ["#projects", "projects"],
  ["#awards", "education"],
  ["#notes", "notes"],
  ["#contact", "contact"],
];

export default function Overview() {
  return (
    <div className="min-h-[100dvh] flex items-center border-b border-[#E5E4E0] dark:border-[#252A36]">
      <div className="mx-auto w-full max-w-3xl px-6 pt-16 pb-24 md:py-14">
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-[#1A1D23] dark:text-[#F2F3F7]">
              Lee Chen Wei{" "}
              <span className="text-[#2456F0] dark:text-[#7C97FF]">(Luis)</span>
            </h1>
            <p className="mt-3 text-base md:text-lg text-[#1A1D23] dark:text-[#F2F3F7]">
              <strong className="font-semibold">AI Engineer</strong> and
              Computer Science (AI) graduate. I build retrieval chatbots, AI
              assistants, and the full-stack apps around them.
            </p>
            <p className="font-mono-ui text-[12px] md:text-[13px] text-[#6B7280] dark:text-[#9AA1B2] mt-2">
              {personalInfo.location} ·{" "}
              <span className="text-[#0E7C66] dark:text-[#37D3A8]">
                ● open to work
              </span>{" "}
              ·{" "}
              <a href={`mailto:${personalInfo.email}`} className={a}>
                {personalInfo.email}
              </a>
            </p>
          </div>
          <Image
            src="/images/LCW.jpeg"
            alt={personalInfo.name}
            width={128}
            height={128}
            priority
            className="photo-in w-[76px] h-[76px] md:w-32 md:h-32 rounded-full object-cover shrink-0 mt-1"
          />
        </div>

        {/* Three flagships */}
        <h2 className="section-title mt-10 md:mt-12">Start with these</h2>
        <div className="mt-3 border-t border-[#E5E4E0] dark:border-[#252A36]">
          {FLAGSHIPS.map((f) => (
            <p
              key={f.title}
              className="py-3 max-w-[70ch] border-b border-[#E5E4E0] dark:border-[#252A36]"
            >
              <a
                href={f.anchor}
                className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7] hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors cursor-pointer"
              >
                {f.title}
              </a>
              <span className="text-[13px] md:text-sm text-[#6B7280] dark:text-[#9AA1B2]">
                : {f.line}.{" "}
              </span>
              <a
                href={f.cta.href}
                {...(f.cta.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-mono-ui text-[12px] md:text-[13px] text-[#2456F0] dark:text-[#7C97FF] whitespace-nowrap hover:underline underline-offset-[3px] cursor-pointer"
              >
                {f.cta.label}
              </a>
            </p>
          ))}
        </div>

        {/* Contact actions: one primary, the rest as plain links */}
        <div className="mt-6 md:mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2456F0] text-white text-[13px] md:text-sm font-medium hover:bg-[#1d47cc] transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            Résumé (PDF)
          </a>
          <a
            href={personalInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-[13px] md:text-sm ${a}`}
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp me
          </a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={`text-[13px] md:text-sm ${a}`}>
            GitHub
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={`text-[13px] md:text-sm ${a}`}>
            LinkedIn
          </a>
        </div>

        {/* Gateway */}
        <div className="mt-8 md:mt-10 pt-4 border-t border-[#E5E4E0] dark:border-[#252A36]">
          <p className="max-w-[70ch] text-[13px] md:text-sm text-[#6B7280] dark:text-[#9AA1B2]">
            Further down: 8 projects with screenshots and architecture
            diagrams, an AI that answers questions about me with citations, and
            a 3D world you can walk. I also write{" "}
            <Link href="/notes" className={a}>notes</Link> on how I decide what
            to build and how I work with AI.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2 md:gap-2.5">
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2456F0]/35 dark:border-[#7C97FF]/40 bg-[#2456F0]/5 dark:bg-[#7C97FF]/10 text-[13px] md:text-sm font-medium text-[#2456F0] dark:text-[#7C97FF] hover:bg-[#2456F0]/12 dark:hover:bg-[#7C97FF]/20 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
              Explore the full portfolio
            </a>
            <Link
              href="/3d"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#7C3AED]/35 dark:border-[#A78BFA]/40 bg-[#7C3AED]/5 dark:bg-[#A78BFA]/10 text-[13px] md:text-sm font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#7C3AED]/12 dark:hover:bg-[#A78BFA]/20 transition-colors cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              Enter the 3D world
            </Link>
            <Link
              href="/notes"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#0E7C66]/35 dark:border-[#4FD1B0]/40 bg-[#0E7C66]/5 dark:bg-[#4FD1B0]/10 text-[13px] md:text-sm font-medium text-[#0E7C66] dark:text-[#4FD1B0] hover:bg-[#0E7C66]/12 dark:hover:bg-[#4FD1B0]/20 transition-colors cursor-pointer"
            >
              <NotebookPen className="w-4 h-4" />
              Read my notes
            </Link>
          </div>
          {/* Section jump row for phones; the desktop rail lives in Header */}
          <nav aria-label="Sections" className="lg:hidden mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono-ui text-[12px]">
            {JUMP.map(([href, label]) => (
              <a key={href} href={href} className="py-1 text-[#6B7280] dark:text-[#9AA1B2] hover:text-[#2456F0] dark:hover:text-[#7C97FF]">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
