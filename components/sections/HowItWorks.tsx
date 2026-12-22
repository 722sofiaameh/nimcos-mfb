import type { ScreenName } from "@/lib/screens";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { Reveal } from "@/components/ui/Reveal";

const steps: { title: string; body: string; screen: ScreenName }[] = [
  {
    title: "Download",
    body: "Get NIMCOS from Google Play or the App Store and tap Open an account.",
    screen: "welcome",
  },
  {
    title: "Verify",
    body: "Confirm who you are with your BVN or NIN, then take a quick face check.",
    screen: "face-check",
  },
  {
    title: "Bank",
    body: "Your account number is ready. Add money, then send, pay and save.",
    screen: "account-ready",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Three steps from download to done."
          description="No paperwork, no branch visit. Just your phone and the ID you already have."
        />
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.12} className="group">
                <div className="relative flex h-[18.75rem] items-start justify-center overflow-hidden rounded-card bg-surface px-10 pt-10 sm:h-[21.25rem]">
                  <PhoneFrame className="w-[13.75rem] shrink-0 transition-transform duration-500 ease-out-soft group-hover:-translate-y-2">
                    <ScreenImage screen={step.screen} sizes="(min-width: 1600px) 13.75vw, 220px" />
                  </PhoneFrame>
                </div>
                <p className="mt-6 font-mono text-caption tracking-[0.16em] text-gold-text uppercase">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-title font-bold tracking-[-0.02em] text-text">{step.title}</h3>
                <p className="mt-2 max-w-xs text-body text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
