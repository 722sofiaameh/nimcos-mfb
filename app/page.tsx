import type { Metadata } from "next";
import { siteDescription } from "@/lib/metadata";
import { site } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { FeatureShowcase } from "@/components/sections/FeatureShowcase";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrustClock } from "@/components/sections/TrustClock";
import { SecurityTrust } from "@/components/sections/SecurityTrust";
import { FaqSection } from "@/components/sections/FaqSection";
import { DownloadCta } from "@/components/sections/DownloadCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.brandName} | ${site.tagline}`,
    description: siteDescription,
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeatureShowcase />
      <HowItWorks />
      <TrustClock />
      <SecurityTrust />
      <FaqSection />
      <DownloadCta />
    </>
  );
}
