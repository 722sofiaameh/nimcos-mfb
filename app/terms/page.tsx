import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { commitments, formatDate, site } from "@/lib/site";
import { LegalDocument, type LegalSection } from "@/components/sections/LegalDocument";

export const metadata = createMetadata({
  title: "Terms of use",
  description: `The terms that apply when you use the ${site.brandName} website and app.`,
  path: "/terms",
});

// [CONFIRM] legal review
const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: (
      <p>
        These terms cover your use of the {site.brandName} website and app. When you open an account you also accept our
        account agreement, which applies to the account itself. If the two differ, the account agreement wins.
      </p>
    ),
  },
  {
    heading: "Opening an account",
    body: (
      <p>
        You must be at least {site.minimumAge}, live in Nigeria and have a valid BVN or NIN. We verify your identity,
        including a face check, before your account opens. Your tier depends on what we&rsquo;ve verified, and{" "}
        <Link href="/personal#tiers">each tier has limits</Link>. We may decline an application where the law or our risk
        policy requires.
      </p>
    ),
  },
  {
    heading: "Using your account",
    body: (
      <p>
        You can send money, pay bills and save within your tier&rsquo;s limits and any limits you set. Check the
        receiver&rsquo;s details before you confirm; we can&rsquo;t always recover money sent to the wrong account,
        though we&rsquo;ll help you try. We may hold or refuse a payment if we suspect fraud or the law requires it.
      </p>
    ),
  },
  {
    heading: "Keeping your account secure",
    body: (
      <p>
        Keep your passcode, transaction PIN and the codes we send you secret, and don&rsquo;t let anyone else use your
        app. Tell us straight away if your phone is lost or you think someone has your details. You may be responsible
        for losses if you share your security details.
      </p>
    ),
  },
  {
    heading: "Fees and charges",
    body: (
      <p>
        Our fees are on the <Link href="/fees">Fees and charges</Link> page. We give at least {commitments.changeNotice}&rsquo; notice of
        any change.
      </p>
    ),
  },
  {
    heading: "Complaints",
    body: (
      <p>
        See our <Link href="/complaints">Complaints</Link> page. You can escalate unresolved complaints to the Central
        Bank of Nigeria.
      </p>
    ),
  },
  {
    heading: "Closing your account",
    body: (
      <p>
        You can close your account at any time in the app or at our office once any amount owed is settled; we&rsquo;ll
        pay your balance to an account in your name. We may close or restrict an account with notice, or without notice
        where the law requires or we suspect fraud.
      </p>
    ),
  },
  {
    heading: "Changes to these terms",
    body: (
      <p>
        We&rsquo;ll tell you about important changes at least {commitments.changeNotice} in advance. If you keep using our services after
        that, the new terms apply.
      </p>
    ),
  },
  {
    heading: "Law",
    body: <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>,
  },
];

export default function TermsPage() {
  return <LegalDocument title="Terms of use" lastUpdated={formatDate(site.lastUpdated.terms)} sections={sections} />;
}
