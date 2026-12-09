import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NoteView from "@/components/NoteView";
import { getNotes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getNotes()).filter((n) => n.zh).map((n) => ({ slug: n.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const zh = (await getNotes()).find((n) => n.slug === slug)?.zh;
  if (!zh) return {};
  return {
    title: `${zh.title} | Lee Chen Wei`,
    description: zh.summary,
    alternates: { languages: { en: `/notes/${slug}` } },
    openGraph: { title: zh.title, description: zh.summary, type: "article", publishedTime: zh.date, locale: "zh_CN" },
  };
}

export default async function NoteZhPage({ params }: Props) {
  const { slug } = await params;
  const notes = await getNotes();
  const i = notes.findIndex((n) => n.slug === slug);
  if (i === -1 || !notes[i].zh) notFound();
  return <NoteView note={notes[i]} zh newer={notes[i - 1]} older={notes[i + 1]} />;
}
