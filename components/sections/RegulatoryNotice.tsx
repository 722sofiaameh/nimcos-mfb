import { Container } from "@/components/ui/Container";
import { RegulatorBadges } from "@/components/ui/RegulatorBadges";
import { Reveal } from "@/components/ui/Reveal";

export function RegulatoryNotice() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <Reveal className="grid gap-10 rounded-[1.75rem] bg-band p-8 text-paper sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="font-mono text-caption tracking-[0.16em] text-gold uppercase">Regulated</p>
            <h2 className="mt-4 font-display text-[1.75rem] leading-[1.15] font-bold tracking-[-0.03em] text-balance sm:text-[2.25rem]">
              Licensed and insured.
            </h2>
          </div>
          <RegulatorBadges variant="rows" tone="light" />
        </Reveal>
      </Container>
    </section>
  );
}
