import type { Metadata } from "next";
import { site, profile, asset } from "@/content/portfolio";
export function metadataFor(
  title: string,
  description: string,
  path: string,
): Metadata {
  const full =
    title === "Home"
      ? profile.name + " · " + profile.title
      : title + " · " + profile.name;
  return {
    title: full,
    description,
    alternates: site ? { canonical: site + path } : undefined,
    openGraph: {
      title: full,
      description,
      ...(site ? { url: site + path, images: [site + "/og.png"] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      ...(site ? { images: [site + "/og.png"] } : {}),
    },
    icons: { icon: asset("/icon.svg") },
  };
}
