"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll } from "motion/react";
import type { ScreenName } from "@/lib/screens";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { Reveal } from "@/components/ui/Reveal";

type Feature = {
  title: string;
  headline: string;
  caption: string;
  screen: ScreenName;
};

const comingSoon = (title: string, live: boolean) => (live ? title : `${title} · Coming soon`);

const FEATURES: Feature[] = [
  {
    title: "Open an account",
    headline: "Your account, open in minutes.",
    caption:
      "Enter your BVN or NIN, take a quick face check and get your 10-digit account number straight away. No branch visit, no paperwork.",
    screen: "verify",
  },
  {
    title: "Send money",
    headline: "See who you're paying before you pay.",
    caption: site.features.interbankTransfers
      ? "Send to any bank in Nigeria and see the receiver's name before you confirm."
      : "Send to any NIMCOS account instantly. Transfers to other Nigerian banks are coming soon.",
    screen: "recipient",
  },
  {
    title: comingSoon("Pay bills", site.features.bills),
    headline: "Airtime, data, light and TV. Sorted.",
    caption:
      "Top up MTN, Airtel, Glo and 9mobile, pay prepaid or postpaid electricity and renew your TV plan. Your meter token appears ready to copy.",
    screen: "electricity-token",
  },
  {
    title: comingSoon("Save", site.features.savingsGoals),
    headline: "Put money aside for what's next.",
    caption:
      "School fees, rent, or a new goal. Set a target and date, and let auto-save move money daily, weekly or monthly while you watch it grow.",
    screen: "goal",
  },
];

const formatStep = (index: number) => String(index + 1).padStart(2, "0");
const LAST = formatStep(FEATURES.length - 1);
const phoneSizes = "(min-width: 1600px) 20vw, (min-width: 1024px) 320px, 240px";

function FeatureText({ feature }: { feature: Feature }) {
  return (
    <>
      <p className="font-mono text-caption tracking-[0.16em] text-gold uppercase">{feature.title}</p>
      <p className="mt-2 max-w-md font-display text-[1.25rem] leading-[1.3] font-semibold text-paper">
        {feature.headline}
      </p>
      <p className="mt-3 max-w-md text-body leading-[1.65] text-paper-muted">{feature.caption}</p>
    </>
  );
}

/** Mobile / tablet: stacked features, each with its real phone screenshot. */
function StackedFeatures() {
  return (
    <div className="lg:hidden">
      <Container className="py-20">
        <p className="font-mono text-caption tracking-[0.24em] text-paper/65 uppercase">
          In the app · {formatStep(0)} / {LAST}
        </p>
        <p className="mt-4 font-display text-[2.5rem] leading-[0.98] font-bold tracking-[-0.04em] text-paper">
          Every feature,
          <span className="block text-gold">page by page.</span>
        </p>
        <ol className="mt-14 space-y-20">
          {FEATURES.map((feature, index) => (
            <li key={feature.title}>
              <Reveal>
                <p className="font-mono text-caption tracking-[0.16em] text-paper/65">
                  {formatStep(index)} / {LAST}
                </p>
                <div className="mt-3">
                  <FeatureText feature={feature} />
                </div>
                <PhoneFrame className="relative mx-auto mt-8 w-[min(64vw,15rem)]">
                  <ScreenImage screen={feature.screen} sizes={phoneSizes} />
                </PhoneFrame>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}

/** Desktop: sticky phone crossfading on scroll, editorial panel on the right. */
function StickyShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(FEATURES.length - 1, Math.floor(latest * FEATURES.length));
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActiveIndex(idx);
    }
  });

  const active = FEATURES[activeIndex];

  return (
    <div ref={sectionRef} className="relative hidden lg:block" style={{ height: `${FEATURES.length * 100}vh` }}>
      <div className="sticky top-0 grid h-screen grid-cols-[1fr_1fr] items-center gap-[6vw] overflow-visible px-(--page-gutter) py-[10vh]">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <m.p
            key={activeIndex}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[14%] right-[calc(var(--page-gutter)-2vw)] font-display text-[clamp(11.25rem,26vw,20rem)] leading-[0.82] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(246,243,234,0.35)]"
          >
            {formatStep(activeIndex)}
          </m.p>
        </div>

        {/* Real phone screenshot, crossfading as you scroll */}
        <div className="relative z-[1] flex justify-center">
          <div aria-hidden className="absolute inset-x-[12%] top-[8%] mx-auto max-w-[28rem] bottom-[8%] rounded-[2rem] bg-band-raised" />
          <PhoneFrame className="relative w-[min(20rem,36vh)]">
            {FEATURES.map((feature, index) => (
              <div
                key={feature.screen}
                className={cn(
                  "absolute inset-0 transition-[opacity,transform] duration-500 ease-out",
                  activeIndex === index ? "opacity-100" : "scale-[1.03] opacity-0",
                )}
              >
                <ScreenImage
                  screen={feature.screen}
                  sizes={phoneSizes}
                  decorative={activeIndex !== index}
                  eager={index === 0}
                />
              </div>
            ))}
          </PhoneFrame>
        </div>

        {/* Editorial panel: heading plus the active feature's copy */}
        <div className="relative z-[1] flex min-h-[20rem] max-w-[35rem] flex-col justify-center">
          <p className="font-mono text-caption tracking-[0.24em] text-paper/65 uppercase">
            In the app · {formatStep(activeIndex)} / {LAST}
          </p>
          <p className="mt-4 font-display text-[clamp(2.75rem,4.5vw,4rem)] leading-[0.98] font-bold tracking-[-0.04em] text-paper">
            Every feature,
            <span className="block text-gold">page by page.</span>
          </p>
          <div className="my-6 flex items-center">
            <span className="h-[2px] w-6 bg-gold" />
            <span className="h-px flex-1 bg-paper-line" />
          </div>
          <m.div
            key={active.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <FeatureText feature={active} />
            <div className="mt-8 flex items-center gap-2" aria-hidden>
              {FEATURES.map((feature, index) => (
                <span
                  key={feature.title}
                  className={cn(
                    "h-[3px] rounded-full transition-all duration-500 ease-out",
                    activeIndex === index ? "w-10 bg-gold" : "w-6 bg-paper-line",
                  )}
                />
              ))}
            </div>
          </m.div>
        </div>

        <p className="absolute right-(--page-gutter) bottom-[2.125rem] z-[1] font-mono text-[0.5625rem] tracking-[0.2em] text-paper/60">
          SCROLL TO CHANGE FEATURE <span className="ml-2 text-gold">↓</span>
        </p>
      </div>
    </div>
  );
}

export function FeatureShowcase() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative bg-band text-paper">
      <h2 id="features-title" className="sr-only">
        Every feature, page by page.
      </h2>
      <StackedFeatures />
      <StickyShowcase />
    </section>
  );
}
