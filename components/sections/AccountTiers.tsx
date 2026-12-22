import { formatNaira, site, type Tier } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TierStamp } from "@/components/ui/TierStamp";
import { Reveal } from "@/components/ui/Reveal";

const presentation = [
  { stamp: "Start here", summary: "Where everyone starts." },
  { stamp: "Everyday", summary: "For everyday spending and saving." },
  { stamp: "Full access", summary: "The highest limits we offer." },
];

const formatLimit = (amount: number | null) => (amount === null ? "No limit" : formatNaira(amount));

const limits = (tier: Tier) => [
  { label: "Largest single deposit", value: formatLimit(tier.singleDeposit) },
  { label: "Maximum balance", value: formatLimit(tier.maxBalance) },
  { label: "Daily sending limit", value: formatLimit(tier.dailySend) },
];

export function AccountTiers() {
  return (
    <section id="tiers" className="scroll-mt-24 bg-surface py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Account tiers"
          title="Start small. Move up when you need to."
          description="Every account sits on one of three levels set by the Central Bank of Nigeria. The more we verify, the more you can do. You can move up at any time in the app or at our office."
        />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {site.tiers.map((tier, index) => (
            <li key={tier.name}>
              <Reveal delay={index * 0.1} className="flex h-full flex-col rounded-card bg-bg p-7 shadow-card">
                <TierStamp tier={index + 1} label={presentation[index].stamp} />
                <p className="mt-6 font-display text-title font-bold tracking-[-0.02em] text-text">
                  {presentation[index].summary}
                </p>
                <h3 className="mt-6 font-mono text-caption tracking-[0.16em] text-muted uppercase">What you need</h3>
                <p className="mt-3 text-body text-text">{tier.needs}</p>
                <h3 className="mt-auto pt-6 font-mono text-caption tracking-[0.16em] text-muted uppercase">Limits</h3>
                <dl className="mt-3 divide-y divide-line border-t border-line text-body">
                  {limits(tier).map((limit) => (
                    <div key={limit.label} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                      <dt className="text-muted">{limit.label}</dt>
                      <dd className="font-semibold text-text tabular-nums">{limit.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-label text-muted">
          Limits follow CBN rules and our own policy and may change. You&rsquo;ll always see your current limits in the
          app under Profile, then Limits.
        </p>
      </Container>
    </section>
  );
}
