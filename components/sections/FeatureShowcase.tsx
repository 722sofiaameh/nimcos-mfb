"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Check } from "lucide-react";
import type { ScreenName } from "@/lib/screens";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { Reveal } from "@/components/ui/Reveal";

type Feature = {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  screen: ScreenName;
};

const features: Feature[] = [
  {
    eyebrow: "Open an account",
    title: "Your account, open in minutes.",
    body: "Enter your BVN or NIN, take a quick face check and set your passcode. No branch visit, no forms to print.",
    points: ["Get your 10-digit account number straight away", "Interrupted? Pick up where you stopped"],
    screen: "verify",
  },
  {
    eyebrow: "Send money",
    title: "See who you're paying before you pay.",
    body: "Type an account number and we show the name on the account before anything leaves. Send to NIMCOS accounts and other Nigerian banks.",
    points: ["Save the people you pay often", "Every payment needs your 4-digit PIN"],
    screen: "recipient",
  },
  {
    eyebrow: "Pay bills",
    title: "Airtime, data, light and TV. Sorted.",
    body: "Top up any network, pay for prepaid or postpaid electricity and renew your TV plan in a few taps. Your meter token shows on screen, ready to copy or share.",
    points: ["MTN, Airtel, Glo and 9mobile", "Saved meters and smartcards for next time"],
    screen: "electricity-token",
  },
  {
    eyebrow: "Save",
    title: "Put money aside for what's next.",
    body: "School fees, rent, a new phone. Set a target and a date, and let auto-save move money daily, weekly or monthly.",
    points: ["Watch each goal fill up", "Add money or withdraw when you choose"],
    screen: "goal",
  },
];

const phoneSizes = "(min-width: 1024px) 290px, 70vw";

function FeatureBlock({
  feature,
  index,
  active,
  onActive,
}: {
  feature: Feature;
  index: number;
  active: boolean;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <li ref={ref} className="lg:flex lg:min-h-[78vh] lg:items-center">
      <Reveal className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-center lg:block">
        <div className={cn("transition-opacity duration-500 lg:opacity-35", active && "lg:opacity-100")}>
          <p className="font-mono text-caption text-muted">
            {String(index + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}
            <span className="ml-3 tracking-[0.16em] text-gold-text uppercase">{feature.eyebrow}</span>
          </p>
          <h3 className="mt-4 max-w-md font-display text-[1.75rem] leading-[1.15] font-bold tracking-[-0.03em] text-balance text-text sm:text-[2.25rem]">
            {feature.title}
          </h3>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-[1.6] text-muted">{feature.body}</p>
          <ul className="mt-6 space-y-3">
            {feature.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-body text-text">
                <span
                  aria-hidden
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success-surface text-primary-text"
                >
                  <Check className="size-3" strokeWidth={2.5} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <PhoneFrame className="mx-auto w-[min(70vw,280px)] lg:hidden">
          <ScreenImage screen={feature.screen} sizes={phoneSizes} />
        </PhoneFrame>
      </Reveal>
    </li>
  );
}

export function FeatureShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section id="features" className="py-20 lg:pt-32 lg:pb-16">
      <Container>
        <SectionHeading
          eyebrow="What you can do"
          title="Everyday banking, without the queue."
          description="Everything you'd go to a banking hall for, on the phone already in your hand."
        />
        <div className="mt-16 lg:mt-4 lg:grid lg:grid-cols-[1fr_minmax(0,290px)] lg:gap-24">
          <ol className="space-y-24 lg:space-y-0">
            {features.map((feature, index) => (
              <FeatureBlock
                key={feature.screen}
                feature={feature}
                index={index}
                active={active === index}
                onActive={setActive}
              />
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-[max(6rem,calc(50vh-20rem))]">
              <PhoneFrame className="w-[290px]">
                {features.map((feature, index) => (
                  <div
                    key={feature.screen}
                    className={cn(
                      "absolute inset-0 transition-[opacity,transform] duration-500 ease-out-soft",
                      active === index ? "opacity-100" : "scale-[1.03] opacity-0",
                    )}
                  >
                    <ScreenImage screen={feature.screen} sizes={phoneSizes} decorative={active !== index} />
                  </div>
                ))}
              </PhoneFrame>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
