import Link from "next/link";
import { ArrowRight, NotebookPen } from "lucide-react";
import { KINDS, formatDate, getNotes } from "@/lib/notes";

/* Home page section: the 3 newest notes, plus a way in to all of them. */
export default async function NotesTeaser() {
  const latest = (await getNotes()).slice(0, 3);
  return (
    <div className="container mx-auto px-6 py-14 md:py-20 max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="section-title">Notes</h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#6B7280] dark:text-[#9AA1B2]">
            My personal notes: what I learn, the AI skills and tools I use, and the stories behind what I build.
          </p>
        </div>
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#0E7C66]/35 dark:border-[#4FD1B0]/40 bg-[#0E7C66]/5 dark:bg-[#4FD1B0]/10 text-[13px] md:text-sm font-medium text-[#0E7C66] dark:text-[#4FD1B0] hover:bg-[#0E7C66]/12 dark:hover:bg-[#4FD1B0]/20 transition-colors"
        >
          <NotebookPen className="w-4 h-4" aria-hidden />
          Read all notes
        </Link>
      </div>

      {latest.length > 0 && (
        <ul className="mt-8 border-t border-[#E5E4E0] dark:border-[#252A36]">
          {latest.map((n) => (
            <li key={n.slug} className="border-b border-[#E5E4E0] dark:border-[#252A36]">
              <Link href={`/notes/${n.slug}`} className="group flex items-start justify-between gap-6 py-5">
                <span className="min-w-0">
                  <span className="block font-display text-lg md:text-xl font-bold leading-snug text-[#1A1D23] dark:text-[#F2F3F7] group-hover:text-[#2456F0] dark:group-hover:text-[#7C97FF] transition-colors">
                    {n.title}
                  </span>
                  <span className="mt-1.5 flex flex-wrap gap-x-2 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
                    <span className="text-[#0E7C66] dark:text-[#4FD1B0]">{KINDS[n.kind]}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={n.date}>{formatDate(n.date)}</time>
                    <span aria-hidden>·</span>
                    <span>{n.minutes} min read</span>
                  </span>
                </span>
                <ArrowRight className="mt-1.5 w-4 h-4 shrink-0 text-[#6B7280] dark:text-[#9AA1B2] group-hover:text-[#2456F0] dark:group-hover:text-[#7C97FF] group-hover:translate-x-0.5 transition-all" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
