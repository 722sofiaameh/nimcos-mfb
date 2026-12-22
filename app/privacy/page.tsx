import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { formatDate, site } from "@/lib/site";
import { LegalDocument, type LegalSection } from "@/components/sections/LegalDocument";
import { EmailLink } from "@/components/ui/ContactLinks";

export const metadata = createMetadata({
  title: "Privacy policy",
  description: `How ${site.legalName} collects, uses and protects your personal information.`,
  path: "/privacy",
});

// [CONFIRM] legal review
const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        {site.legalName} (&ldquo;{site.brandName}&rdquo;, &ldquo;we&rdquo;) is a microfinance bank licensed by the
        Central Bank of Nigeria, with its head office at {site.headOffice}. We are the data controller for the personal
        data described here. Contact our data protection team at <EmailLink email={site.privacyEmail} />.
      </p>
    ),
  },
  {
    heading: "Information we collect",
    body: (
      <ul>
        <li>Identity: name, date of birth, gender, photo, BVN, NIN and ID documents you upload.</li>
        <li>
          Biometric: a face scan at sign-up and when you add a new phone, used only to confirm you are who you say you
          are.
        </li>
        <li>Contact: phone number, email, home address, next of kin.</li>
        <li>Financial: your accounts, balances, transactions, and who you send money to or receive it from.</li>
        <li>
          Device and usage: phone model, operating system, app version, device identifiers, IP address, and how you use
          the app, to keep your account secure.
        </li>
        <li>Communications: messages, calls and complaints you send us.</li>
      </ul>
    ),
  },
  {
    heading: "How we use it, and why we're allowed to",
    body: (
      <>
        <ul>
          <li>To open and run your account and process payments (performing our contract with you).</li>
          <li>
            To verify your identity, prevent fraud and money laundering, and report to regulators (meeting our legal
            obligations).
          </li>
          <li>To keep your account and our systems secure (legitimate interests and legal duties).</li>
          <li>To send service messages such as alerts and statements (contract and legal duty).</li>
          <li>To tell you about new products, only if you agree; you can stop at any time (consent).</li>
        </ul>
        <p>We do not sell your personal data.</p>
      </>
    ),
  },
  {
    heading: "Who we share it with",
    body: (
      <ul>
        <li>
          Regulators and authorities: the Central Bank of Nigeria, NDIC, the Nigerian Financial Intelligence Unit, tax
          authorities, and law enforcement where the law requires.
        </li>
        <li>
          Identity and payment systems: NIBSS (BVN checks and transfers), NIMC (NIN checks) and licensed identity
          verification providers.
        </li>
        <li>
          Service providers who host and operate our banking systems, send SMS and email, and support our customers,
          under contract, bound by confidentiality, and only for the purposes above.
        </li>
        <li>Credit bureaus, only if you take a loan from us.</li>
        <li>The other party in a transaction, who sees your name as sender or receiver.</li>
      </ul>
    ),
  },
  {
    heading: "Where we keep it",
    body: (
      <p>
        Your personal and account data is stored and processed in Nigeria. If any data ever has to leave Nigeria, we will
        only do so where the Nigeria Data Protection Act 2023 and CBN rules allow, with safeguards in place.
      </p>
    ),
  },
  {
    heading: "How long we keep it",
    body: (
      <p>
        For as long as you are our customer, and at least 5 years after your account closes or a transaction is
        completed, as anti-money-laundering law requires. Unfinished account applications are deleted after 30 days. Face
        scans are kept only as long as needed for verification and fraud prevention.
      </p>
    ),
  },
  {
    heading: "How we protect it",
    body: (
      <p>
        Encryption in transit and at rest, strict staff access controls, device verification, monitoring for unusual
        activity, regular security testing and staff training.
      </p>
    ),
  },
  {
    heading: "Your rights",
    body: (
      <p>
        Under the Nigeria Data Protection Act 2023 you can ask to see the data we hold about you, correct it, delete it
        (where the law doesn&rsquo;t require us to keep it), restrict or object to how we use it, receive a copy in a
        common format, and withdraw consent for marketing at any time. Email <EmailLink email={site.privacyEmail} />; we
        reply within 30 days. You can also complain to the Nigeria Data Protection Commission (
        <a href="https://ndpc.gov.ng">ndpc.gov.ng</a>).
      </p>
    ),
  },
  {
    heading: "Cookies",
    body: (
      <p>
        See our <Link href="/cookies">Cookie policy</Link>.
      </p>
    ),
  },
  {
    heading: "Changes",
    body: <p>We&rsquo;ll post updates here and tell you in the app about important changes.</p>,
  },
  {
    heading: "Contact",
    body: (
      <p>
        <EmailLink email={site.privacyEmail} />, or write to the Data Protection Officer at {site.headOffice}.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument title="Privacy policy" lastUpdated={formatDate(site.lastUpdated.privacy)} sections={sections} />
  );
}
