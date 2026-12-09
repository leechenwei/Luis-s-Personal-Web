import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NoteView from "@/components/NoteView";
import { getNotes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getNotes()).map((n) => ({ slug: n.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = (await getNotes()).find((n) => n.slug === slug);
  if (!note) return {};
  return {
    title: `${note.title} | Lee Chen Wei`,
    description: note.summary,
    alternates: note.zh ? { languages: { "zh-Hans": `/notes/${slug}/zh` } } : undefined,
    openGraph: { title: note.title, description: note.summary, type: "article", publishedTime: note.date },
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const notes = await getNotes();
  const i = notes.findIndex((n) => n.slug === slug);
  if (i === -1) notFound();
  return <NoteView note={notes[i]} newer={notes[i - 1]} older={notes[i + 1]} />;
}
