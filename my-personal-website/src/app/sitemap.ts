import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://luis-s-personal-web.vercel.app";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects/agentic-rag`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/3d`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
