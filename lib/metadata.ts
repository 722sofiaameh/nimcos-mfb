import type { Metadata } from "next";
import { site } from "@/lib/site";

export const siteDescription =
  "Open a NIMCOS account on your phone with your BVN or NIN. Send money, pay bills and save towards what matters.";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

export function createMetadata({ title, description, path }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.brandName}`,
      description,
      url: path,
      siteName: site.brandName,
      locale: "en_NG",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.brandName}`,
      description,
    },
  };
}
