import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TierStamp } from "@/components/ui/TierStamp";
import { Reveal } from "@/components/ui/Reveal";

const tiers = [
  {
    tier: 1,
    stamp: "Start here",
    summary: "Where everyone starts.",
    needs: ["TODO: Tier 1 requirements"],
    limits: "TODO: Tier 1 balance and daily limits",
  },
  {
    tier: 2,
    stamp: "Everyday",
    summary: "For everyday spending and saving.",
    needs: ["TODO: Tier 2 requirements"],
    limits: "TODO: Tier 2 balance and daily limits",
  },
  {
    tier: 3,
    stamp: "Full access",
    summary: "The highest limits we offer.",
    needs: [
      "Proof of address: a utility bill or bank statement from the last 3 months",
      "A valid ID",
      "Your signature, drawn on screen",
    ],
    limits: "TODO: Tier 3 balance and daily limits",
  },
];

export function AccountTiers() {
  return (
    <section id="tiers" className="scroll-mt-24 bg-surface py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Account tiers"
          title="Start small. Move up when you need to."
          description="Your tier sets how much you can hold, send and receive. Upgrading happens in the app. Add the details, and we'll review them."
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {tiers.map((item, index) => (
            <li key={item.tier}>
              <Reveal delay={index * 0.1} className="flex h-full flex-col rounded-card bg-bg p-7 shadow-card">
                <TierStamp tier={item.tier} label={item.stamp} />
                <p className="mt-6 font-display text-title font-bold tracking-[-0.02em] text-text">{item.summary}</p>
                <h3 className="mt-6 font-mono text-caption tracking-[0.16em] text-muted uppercase">What you need</h3>
                <ul className="mt-3 space-y-2 text-body text-text">
                  {item.needs.map((need) => (
                    <li key={need}>{need}</li>
                  ))}
                </ul>
                <h3 className="mt-6 font-mono text-caption tracking-[0.16em] text-muted uppercase">Limits</h3>
                <p className="mt-3 text-body text-text">{item.limits}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
