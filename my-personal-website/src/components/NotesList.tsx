"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export type ListItem = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  dateLabel: string;
  kind: string;
  kindLabel: string;
  minutes: number;
  draft: boolean;
  hasZh: boolean;
  cover?: { src: string; alt: string };
};

const muted = "text-[#6B7280] dark:text-[#9AA1B2]";

/** The /notes list with category filter chips. The filter lives in ?kind= so a filtered view can be shared. */
export default function NotesList({ items, kinds }: { items: ListItem[]; kinds: [string, string][] }) {
  const router = useRouter();
  const kind = useSearchParams().get("kind");
  const active = kinds.some(([k]) => k === kind) ? kind : null;
  const shown = active ? items.filter((n) => n.kind === active) : items;
  const counts = Object.fromEntries(kinds.map(([k]) => [k, items.filter((n) => n.kind === k).length]));

  const chip = (k: string | null, label: string, count: number) => {
    const on = active === k;
    return (
      <button
        key={k ?? "all"}
        type="button"
        aria-pressed={on}
        onClick={() => router.replace(k ? `/notes?kind=${k}` : "/notes", { scroll: false })}
        className={`rounded-full border px-3.5 py-1.5 font-mono-ui text-[12px] transition-colors cursor-pointer ${
          on
            ? "border-[#2456F0] dark:border-[#7C97FF] bg-[#2456F0]/10 dark:bg-[#7C97FF]/15 text-[#2456F0] dark:text-[#7C97FF]"
            : `border-[#E5E4E0] dark:border-[#252A36] ${muted} hover:text-[#2456F0] dark:hover:text-[#7C97FF]`
        }`}
      >
        {label} <span className="opacity-60">{count}</span>
      </button>
    );
  };

  return (
    <>
      <div role="group" aria-label="Filter by category" className="mt-10 flex flex-wrap gap-2">
        {chip(null, "All", items.length)}
        {kinds.filter(([k]) => counts[k] > 0).map(([k, label]) => chip(k, label, counts[k]))}
      </div>

      <ol className="mt-8 border-t border-[#E5E4E0] dark:border-[#252A36]">
        {shown.map((n) => (
          <li key={n.slug} className="border-b border-[#E5E4E0] dark:border-[#252A36]">
            <Link href={`/notes/${n.slug}`} className="group flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7 py-7 md:py-8 focus-visible:outline-none">
              {n.cover && (
                <Image src={n.cover.src} alt={n.cover.alt} width={1600} height={1000} sizes="(min-width: 640px) 14rem, 100vw"
                  className="w-full sm:w-56 sm:order-2 shrink-0 aspect-[16/10] object-cover rounded-lg border border-[#E5E4E0] dark:border-[#252A36] transition-opacity group-hover:opacity-90" />
              )}
              <span className="block min-w-0 flex-1">
                <h2 className="font-display text-xl md:text-2xl font-bold leading-snug text-[#1A1D23] dark:text-[#F2F3F7] group-hover:text-[#2456F0] dark:group-hover:text-[#7C97FF] group-focus-visible:underline transition-colors text-balance">
                  {n.title}
                </h2>
                <p className="mt-2 text-[15px] md:text-base leading-relaxed text-[#374151] dark:text-[#C3C8D4]">{n.summary}</p>
                <p className={`mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-ui text-[12px] ${muted}`}>
                  <span className="text-[#0E7C66] dark:text-[#4FD1B0]">{n.kindLabel}</span>
                  <span aria-hidden>·</span>
                  <time dateTime={n.date}>{n.dateLabel}</time>
                  <span aria-hidden>·</span>
                  <span>{n.minutes} min read</span>
                  {n.hasZh && <span className="ml-1 rounded border border-[#E5E4E0] dark:border-[#252A36] px-1.5" lang="zh-Hans">中文</span>}
                  {n.draft && <span className="ml-1 rounded border border-current px-1.5">draft, dev only</span>}
                </p>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
