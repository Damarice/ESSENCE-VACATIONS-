import type { Metadata } from "next";
import { site } from "@/data/site";
import { images } from "@/data/images";
export function buildMeta(o: { title: string; description: string; path: string; image?: string }): Metadata {
  const img = o.image ?? images.hero;
  const canonical = site.url ? new URL(o.path, site.url).toString() : undefined;
  const imageUrl = site.url ? new URL(img, site.url).toString() : undefined;
  return {
    title: o.title,
    description: o.description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title: o.title,
      description: o.description,
      siteName: site.name,
      type: "website",
      ...(canonical ? { url: canonical } : {}),
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, ...(imageUrl ? { images: [imageUrl] } : {}) },
  };
}
