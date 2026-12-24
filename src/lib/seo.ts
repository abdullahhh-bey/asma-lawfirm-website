import type { Metadata } from "next";

export const siteUrl = "https://www.asmalawyersinpakistan.com";

export const defaultKeywords = [
  "law firm in Pakistan",
  "lawyer in Faisalabad",
  "Asma Law Associates",
  "Asma Tanveer Randhawa advocate",
  "family lawyer Pakistan",
  "property lawyer Pakistan",
  "overseas Pakistani lawyer",
];

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${siteUrl}${path}`;
  const fullTitle = `${title} | Asma Law Associates`;

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Asma Law Associates",
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
