import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const facts = [
  { label: "Regulator", value: "Central Bank of Nigeria" },
  { label: "Licence", value: siteConfig.regulatory.cbnLicence },
  { label: "Deposit insurance", value: siteConfig.regulatory.ndic },
  { label: "Registration", value: siteConfig.regulatory.rcNumber },
];

export function RegulatoryNotice() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <Reveal className="rounded-[1.75rem] bg-band p-8 text-paper sm:p-12">
          <p className="font-mono text-caption tracking-[0.16em] text-gold uppercase">Regulated and accountable</p>
          <h2 className="mt-4 max-w-xl font-display text-[1.75rem] leading-[1.15] font-bold tracking-[-0.03em] text-balance sm:text-[2.25rem]">
            {siteConfig.legalName} is licensed by the Central Bank of Nigeria.
          </h2>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-card bg-paper-line sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-band p-5">
                <dt className="font-mono text-caption tracking-[0.16em] text-paper-muted uppercase">{fact.label}</dt>
                <dd className="mt-2 text-body">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
