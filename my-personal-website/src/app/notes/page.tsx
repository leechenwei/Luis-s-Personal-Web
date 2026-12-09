import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import NotesList from "@/components/NotesList";
import { ArrowLeft } from "lucide-react";
import { KINDS, formatDate, getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes: how I think and build | Lee Chen Wei",
  description:
    "What I learn, the skills and tools I use, and the stories behind my projects. Written for fresh grads and anyone who builds with AI.",
};

const a = "text-[#2456F0] dark:text-[#7C97FF] underline underline-offset-[3px] decoration-[#2456F0]/30 dark:decoration-[#7C97FF]/40 hover:decoration-[#2456F0] dark:hover:decoration-[#7C97FF]";
const muted = "text-[#6B7280] dark:text-[#9AA1B2]";

export default async function NotesPage() {
  const notes = await getNotes();
  return (
    <main className="mx-auto max-w-[68ch] px-6 py-16 md:py-24">
      <Link href="/" className={`inline-flex items-center gap-1.5 font-mono-ui text-[12px] ${a}`}>
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> portfolio
      </Link>

      <h1 className="mt-8 font-display text-4xl md:text-6xl font-bold text-[#1A1D23] dark:text-[#F2F3F7] text-balance">
        Notes
      </h1>
      <p className="mt-4 text-base md:text-lg leading-relaxed text-[#374151] dark:text-[#C3C8D4]">
        What I learn, the skills and tools I use, and the stories behind what I
        build. Written for fresh grads and anyone who builds with AI.
      </p>

      {notes.length === 0 ? (
        <p className={`mt-14 text-[15px] ${muted}`}>No notes here yet.</p>
      ) : (
        <Suspense>
          <NotesList
            kinds={Object.entries(KINDS)}
            items={notes.map((n) => ({
              slug: n.slug, title: n.title, summary: n.summary, date: n.date, dateLabel: formatDate(n.date),
              kind: n.kind, kindLabel: KINDS[n.kind], minutes: n.minutes, draft: n.draft, hasZh: !!n.zh, cover: n.cover,
            }))}
          />
        </Suspense>
      )}
    </main>
  );
}
