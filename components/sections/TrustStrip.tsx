import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

const items = [
  { label: "Regulated", text: `Licensed by the Central Bank of Nigeria. ${siteConfig.regulatory.cbnLicence}` },
  { label: "Deposits", text: siteConfig.regulatory.ndic },
  { label: "Your ID", text: "Open your account with the BVN or NIN you already have." },
  { label: "Face check", text: "Every new account is matched to the face on its ID." },
];

export function TrustStrip() {
  return (
    <section aria-label="Why you can trust NIMCOS" className="border-y border-line py-8">
      <Container>
        <ul className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0 lg:grid-cols-4 lg:gap-x-0 lg:divide-x">
          {items.map((item) => (
            <li key={item.label} className="py-4 first:pt-0 last:pb-0 sm:py-4 lg:px-7 lg:py-1 lg:first:pl-0 lg:last:pr-0">
              <p className="font-mono text-caption tracking-[0.16em] text-gold-text uppercase">{item.label}</p>
              <p className="mt-2 text-body text-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
