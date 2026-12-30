import type { Metadata } from "next";
import { copy } from "@/lib/portfolio-data";
import { heroPortrait } from "@/lib/portfolio-media";

export const siteUrl = "https://quantm.is-a.dev";

export const homeCopy = {
  title: copy.hero.heading.en,
  description: copy.hero.body.en,
};

export const sharingImage = {
  url: `${siteUrl}/opengraph-image?v=${encodeURIComponent(heroPortrait)}`,
  width: 1200,
  height: 630,
  alt: "Trần Minh Quân",
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      images: [sharingImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [sharingImage],
    },
  };
}
