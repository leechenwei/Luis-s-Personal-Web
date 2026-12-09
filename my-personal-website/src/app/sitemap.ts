import type { MetadataRoute } from "next";
import { getNotes } from "@/lib/notes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://luis-s-personal-web.vercel.app";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects/agentic-rag`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/3d`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/notes`, changeFrequency: "weekly", priority: 0.7 },
    ...(await getNotes()).flatMap((n) => [
      { url: `${base}/notes/${n.slug}`, lastModified: n.date, priority: 0.6 },
      ...(n.zh ? [{ url: `${base}/notes/${n.slug}/zh`, lastModified: n.zh.date, priority: 0.5 }] : []),
    ]),
  ];
}
