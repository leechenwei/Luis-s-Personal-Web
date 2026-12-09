import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { KINDS, formatDate, type Note } from "@/lib/notes";

const a = "text-[#2456F0] dark:text-[#7C97FF] underline underline-offset-[3px] decoration-[#2456F0]/30 dark:decoration-[#7C97FF]/40 hover:decoration-[#2456F0] dark:hover:decoration-[#7C97FF]";
const muted = "text-[#6B7280] dark:text-[#9AA1B2]";

const UI = {
  en: { all: "all notes", read: "min read", onPage: "On this page", older: "Older", newer: "Newer", more: "More notes", projects: "projects", contact: "contact" },
  zh: { all: "所有笔记", read: "分钟阅读", onPage: "本页内容", older: "较早", newer: "较新", more: "更多笔记", projects: "项目", contact: "联系" },
};
const KINDS_ZH: Record<keyof typeof KINDS, string> = { lesson: "心得", toolkit: "技能与工具", story: "故事" };

/** One note page. `note` is the English note; `zh` renders its Chinese version instead. */
export default function NoteView({ note, zh, newer, older }: { note: Note; zh?: boolean; newer?: Note; older?: Note }) {
  const shown = zh && note.zh ? note.zh : note;
  const lang = shown.lang;
  const t = UI[lang];
  const date = lang === "zh" ? new Date(`${shown.date}T00:00:00Z`).toLocaleDateString("zh-CN", { dateStyle: "long", timeZone: "UTC" }) : formatDate(shown.date);
  const cover = shown.cover ?? note.cover;

  return (
    <div lang={lang === "zh" ? "zh-Hans" : "en"} className="mx-auto max-w-[68ch] xl:max-w-[calc(68ch+16rem)] px-6 py-16 md:py-24 xl:grid xl:grid-cols-[minmax(0,68ch)_13rem] xl:gap-12">
      <main className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/notes" className={`inline-flex items-center gap-1.5 font-mono-ui text-[12px] ${a}`}>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> {t.all}
          </Link>
          {note.zh && (
            <nav aria-label="Language" className="flex items-center gap-1 font-mono-ui text-[12px]">
              {([["en", "English", `/notes/${note.slug}`], ["zh", "中文", `/notes/${note.slug}/zh`]] as const).map(([l, label, href]) =>
                l === lang ? (
                  <span key={l} aria-current="page" className="rounded px-2 py-1 bg-[#2456F0]/10 dark:bg-[#7C97FF]/15 text-[#2456F0] dark:text-[#7C97FF]">{label}</span>
                ) : (
                  <Link key={l} href={href} hrefLang={l === "zh" ? "zh-Hans" : "en"} className={`rounded px-2 py-1 ${muted} hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors`}>{label}</Link>
                ),
              )}
            </nav>
          )}
        </div>

        <h1 className={`mt-8 font-display text-3xl md:text-5xl font-bold leading-[1.1] text-[#1A1D23] dark:text-[#F2F3F7] ${lang === "zh" ? "" : "text-balance"}`}>{shown.title}</h1>
        <p className="mt-4 text-lg md:text-xl leading-relaxed text-[#374151] dark:text-[#C3C8D4]">{shown.summary}</p>
        <p className={`mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-ui text-[12px] ${muted}`}>
          <Link href={`/notes?kind=${note.kind}`} className="text-[#0E7C66] dark:text-[#4FD1B0] hover:underline underline-offset-[3px]">
            {lang === "zh" ? KINDS_ZH[note.kind] : KINDS[note.kind]}
          </Link>
          <span aria-hidden>·</span>
          <time dateTime={shown.date}>{date}</time>
          <span aria-hidden>·</span>
          <span>{shown.minutes} {t.read}</span>
          {shown.tags.map((tag) => (
            <span key={tag} className="ml-1 rounded border border-[#E5E4E0] dark:border-[#252A36] px-1.5">{tag}</span>
          ))}
        </p>

        {cover && (
          <Image src={cover.src} alt={cover.alt} width={1600} height={1000} priority sizes="(min-width: 768px) 68ch, 100vw"
            className="mt-8 w-full h-auto rounded-xl border border-[#E5E4E0] dark:border-[#252A36]" />
        )}

        {/* Trusted HTML: Markdown written by the site owner, rendered at build time.
            Link preview text from other sites is escaped in src/lib/notes.ts. */}
        <article className={`note mt-10 ${cover ? "" : "pt-2 border-t border-[#E5E4E0] dark:border-[#252A36]"}`} dangerouslySetInnerHTML={{ __html: shown.body }} />

        {(newer || older) && (
          <nav aria-label={t.more} className="mt-16 grid gap-4 sm:grid-cols-2 border-t border-[#E5E4E0] dark:border-[#252A36] pt-8">
            {[older && { n: older, label: t.older, right: false }, newer && { n: newer, label: t.newer, right: true }].map(
              (x, k) =>
                x && (
                  <Link key={k} href={`/notes/${x.n.slug}${lang === "zh" && x.n.zh ? "/zh" : ""}`} className={`group block ${x.right ? "sm:text-right sm:col-start-2" : ""}`}>
                    <span className={`font-mono-ui text-[12px] ${muted}`}>{x.label}</span>
                    <span className="mt-1 block font-display font-bold text-[#1A1D23] dark:text-[#F2F3F7] group-hover:text-[#2456F0] dark:group-hover:text-[#7C97FF] transition-colors">
                      {lang === "zh" && x.n.zh ? x.n.zh.title : x.n.title}
                    </span>
                  </Link>
                ),
            )}
          </nav>
        )}

        <p className="mt-16 pt-6 border-t border-[#E5E4E0] dark:border-[#252A36] font-mono-ui text-[12px]">
          <Link href="/notes" className={a}>{t.all}</Link>
          <span className={muted}>{"   ·   "}</span>
          <Link href="/#projects" className={a}>{t.projects}</Link>
          <span className={muted}>{"   ·   "}</span>
          <Link href="/#contact" className={a}>{t.contact}</Link>
        </p>
      </main>

      {shown.headings.length >= 3 && (
        <aside className="hidden xl:block">
          <nav aria-label={t.onPage} className="sticky top-24 mt-[9.5rem]">
            <p className={`font-mono-ui text-[12px] ${muted}`}>{t.onPage}</p>
            <ul className="mt-3 space-y-2 text-[13px] leading-snug">
              {shown.headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-[#374151] dark:text-[#C3C8D4] hover:text-[#2456F0] dark:hover:text-[#7C97FF] transition-colors">{h.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </div>
  );
}
