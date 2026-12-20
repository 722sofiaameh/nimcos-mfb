import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/metadata";
import { LegalDocument, type LegalSection } from "@/components/sections/LegalDocument";

export const metadata = createMetadata({
  title: "Terms of use",
  description: `The terms that apply when you use the ${siteConfig.name} website and app.`,
  path: "/terms",
});

const sections: LegalSection[] = [
  { heading: "About these terms", body: "TODO: scope of the terms and how they relate to the account agreement." },
  { heading: "Opening an account", body: "TODO: eligibility, identity verification and account tiers." },
  { heading: "Using your account", body: "TODO: transfers, bill payments, limits and fees." },
  { heading: "Keeping your account secure", body: "TODO: customer responsibilities for passcode, PIN and devices." },
  { heading: "Fees and charges", body: "TODO: link to the current fee schedule." },
  { heading: "Complaints", body: "TODO: complaint handling process and escalation to the CBN." },
  { heading: "Closing your account", body: "TODO: how customers and the bank can close an account." },
  { heading: "Changes to these terms", body: "TODO: notice period for changes." },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of use"
      lastUpdated="TODO: date"
      intro={`These terms apply when you use the ${siteConfig.name} website and app. Please read them carefully.`}
      sections={sections}
    />
  );
}
