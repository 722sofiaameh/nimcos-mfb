import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { formatDate, site } from "@/lib/site";
import { LegalDocument, type LegalSection } from "@/components/sections/LegalDocument";
import { EmailLink } from "@/components/ui/ContactLinks";

export const metadata = createMetadata({
  title: "Cookie policy",
  description: `How the ${site.brandName} website uses cookies, and how to manage them.`,
  path: "/cookies",
});

// [CONFIRM] legal review
const sections: LegalSection[] = [
  { heading: "What cookies are", body: <p>Cookies are small files a website saves in your browser.</p> },
  {
    heading: "What we use",
    body: (
      <p>
        Our website uses only the cookies it needs to work: to keep the site secure, remember if you closed the launch
        banner, and protect our forms from spam. They don&rsquo;t track you across other websites, and we don&rsquo;t use
        them for advertising.
      </p>
    ),
  },
  {
    heading: "Analytics",
    body: (
      <p>
        We don&rsquo;t currently use analytics cookies. If we add them, we&rsquo;ll ask for your consent first, and you
        can change your choice at any time.
      </p>
    ),
  },
  {
    heading: "Our app",
    body: (
      <p>
        The {site.brandName} app doesn&rsquo;t use cookies. How it handles your data is explained in our{" "}
        <Link href="/privacy">Privacy policy</Link>.
      </p>
    ),
  },
  {
    heading: "Managing cookies",
    body: (
      <p>
        You can delete or block cookies in your browser settings. If you block essential cookies, some parts of the site
        may not work.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        Questions? Email <EmailLink email={site.privacyEmail} />.
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalDocument
      title="Cookie policy"
      lastUpdated={formatDate(site.lastUpdated.cookies)}
      sections={sections}
      numbered={false}
    />
  );
}
