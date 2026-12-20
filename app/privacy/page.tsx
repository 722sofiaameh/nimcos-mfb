import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/metadata";
import { LegalDocument, type LegalSection } from "@/components/sections/LegalDocument";

export const metadata = createMetadata({
  title: "Privacy policy",
  description: `How ${siteConfig.legalName} collects, uses and protects your personal information.`,
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: "TODO: legal entity details, registered address and data protection officer contact.",
  },
  {
    heading: "Information we collect",
    body: "TODO: identity data (BVN, NIN, face check), contact details, device information and transaction records.",
  },
  { heading: "How we use your information", body: "TODO: purposes and lawful basis under the NDPA." },
  { heading: "Who we share it with", body: "TODO: regulators, identity verification partners and service providers." },
  { heading: "How long we keep it", body: "TODO: retention periods." },
  { heading: "How we protect it", body: "TODO: security measures." },
  { heading: "Your rights", body: "TODO: access, correction, deletion and objection rights, and how to use them." },
  { heading: "Contact us", body: "TODO: privacy contact email and postal address." },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy policy"
      lastUpdated="TODO: date"
      intro={`This policy explains what personal information ${siteConfig.legalName} collects when you use our website and app, why we collect it, and the choices you have.`}
      sections={sections}
    />
  );
}
