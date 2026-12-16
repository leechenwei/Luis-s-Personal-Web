import Link from "next/link";
import { personalInfo } from "@/data/projects";
import { FileText, MessageCircle, Github, Linkedin, Mail } from "lucide-react";

const btn =
  "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E5E4E0] dark:border-[#252A36] bg-white dark:bg-[#161A24] text-sm text-[#374151] dark:text-[#C3C8D4] hover:border-[#2456F0]/40 dark:hover:border-[#7C97FF]/50 transition-colors cursor-pointer";

export default function Contact() {
  return (
    <div className="container mx-auto px-6 py-20 md:py-28 max-w-4xl">
      <h2 className="font-display text-3xl md:text-5xl font-bold text-[#1A1D23] dark:text-[#F2F3F7] max-w-xl">
        Get in touch
      </h2>
      <p className="mt-4 text-[15px] text-[#6B7280] dark:text-[#9AA1B2] max-w-md">
        I&apos;m open to graduate and junior AI / software engineer roles. WhatsApp reaches me
        fastest. The Ask AI button answers questions about my work.
      </p>

      <div className="mt-8 flex flex-wrap gap-2.5">
        <a
          href={personalInfo.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2456F0] text-white text-sm font-medium hover:bg-[#1d47cc] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp {personalInfo.phone}
        </a>
        <a href={`mailto:${personalInfo.email}`} className={btn}>
          <Mail className="w-4 h-4" />
          {personalInfo.email}
        </a>
        <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className={btn}>
          <FileText className="w-4 h-4" />
          Résumé
        </a>
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={btn}>
          <Github className="w-4 h-4" />
          GitHub
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={btn}>
          <Linkedin className="w-4 h-4" />
          LinkedIn
        </a>
      </div>

      <div className="mt-16 pt-6 border-t border-[#E5E4E0] dark:border-[#252A36]">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
          <a href="#overview" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">top</a>
          <a href="#about" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">about</a>
          <a href="#experience" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">experience</a>
          <a href="#projects" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">projects</a>
          <a href="#awards" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">education</a>
          <a href="/3d" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">3d world</a>
          <Link href="/notes" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">notes</Link>
          <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">résumé</a>
        </nav>
        <p className="mt-4 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#7A8194]">
          © {new Date().getFullYear()} Lee Chen Wei · Selangor, Malaysia
        </p>
      </div>
    </div>
  );
}
