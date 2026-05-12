import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

export function createPageMetadata({
  title,
  path = "/",
  description: pageDescription = siteConfig.description
}: {
  title?: string;
  path?: string;
  description?: string;
} = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | ${siteConfig.titleSuffix}`;
  const url = new URL(path, siteConfig.baseUrl);

  return {
    title: fullTitle,
    description: pageDescription,
    metadataBase: new URL(siteConfig.baseUrl),
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description: pageDescription,
      url,
      siteName: siteConfig.name,
      locale: "pt_BR",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: pageDescription
    }
  };
}
