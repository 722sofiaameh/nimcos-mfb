"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";

type BookFeature = {
  number: string;
  title: string;
  headline: string;
  caption: string;
  image: string;
  imageAlt: string;
  emblem: "account" | "send" | "bills" | "save";
};

const FEATURES: BookFeature[] = [
  {
    number: "1.",
    title: "Open an account",
    headline: "Your account, open in minutes.",
    caption:
      "Enter your BVN or NIN, take a quick face check and get your 10-digit account number straight away. No branch visit, no paperwork.",
    image: "/screens/verify-light.webp",
    imageAlt: "NIMCOS account verification screen",
    emblem: "account",
  },
  {
    number: "2.",
    title: "Send money",
    headline: "See who you're paying before you pay.",
    caption:
      "Type an account number and confirm the recipient's name before anything leaves. Send to NIMCOS and other Nigerian banks with your 4-digit PIN.",
    image: "/screens/recipient-light.webp",
    imageAlt: "NIMCOS transfer recipient screen",
    emblem: "send",
  },
  {
    number: "3.",
    title: "Pay bills",
    headline: "Airtime, data, light and TV. Sorted.",
    caption:
      "Top up MTN, Airtel, Glo and 9mobile, pay prepaid or postpaid electricity and renew your TV plan. Your meter token appears ready to copy.",
    image: "/screens/electricity-token-light.webp",
    imageAlt: "NIMCOS electricity token receipt screen",
    emblem: "bills",
  },
  {
    number: "4.",
    title: "Save",
    headline: "Put money aside for what's next.",
    caption:
      "School fees, rent, or a new goal. Set a target and date, and let auto-save move money daily, weekly or monthly while you watch it grow.",
    image: "/screens/goal-light.webp",
    imageAlt: "NIMCOS savings goal progress screen",
    emblem: "save",
  },
];

const formatStep = (index: number) => String(index + 1).padStart(2, "0");
const LAST = formatStep(FEATURES.length - 1);

function BookEmblem({ type }: { type: BookFeature["emblem"] }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="size-16 text-ink sm:size-20" aria-hidden="true">
      {type === "account" && (
        <>
          <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="40" cy="34" r="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M26 55c3-7 9-10 14-10s11 3 14 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {type === "send" && (
        <>
          <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M28 40h24M44 32l8 8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === "bills" && (
        <>
          <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M43 24 30 43h10l-3 13 13-19H40l3-13Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      )}
      {type === "save" && (
        <>
          <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="10" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

function LeftPage({ entry }: { entry: BookFeature }) {
  return (
    <div className="open-book-page editorial-left-page">
      <div className="relative mx-auto w-[78%] -rotate-[1.5deg] bg-[#faf7f0] p-2 pb-3 shadow-[0_6px_16px_rgba(18,26,22,0.18)]">
        {/* Washi tape strips */}
        <span
          aria-hidden
          className="absolute -top-1.5 left-4 h-2 w-7 -rotate-[18deg] bg-[#b25b4b]/80"
        />
        <span
          aria-hidden
          className="absolute -top-1 right-4 h-2 w-7 rotate-[22deg] bg-[#b25b4b]/80"
        />
        <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={entry.image}
            alt={entry.imageAlt}
            className="size-full object-cover object-top"
            loading="lazy"
          />
        </div>
      </div>

      <p className="mt-4 font-serif text-[0.75rem] leading-[1.5] text-ink/85 italic sm:text-[0.8125rem]">
        {entry.caption}
      </p>
    </div>
  );
}

function RightPage({ entry }: { entry: BookFeature }) {
  return (
    <div className="editorial-right-content flex h-full flex-col justify-between">
      <div>
        <span className="block font-serif text-[0.75rem] text-ink/70 italic">{entry.number}</span>
        <strong className="mt-1 block font-serif text-[1.25rem] leading-[1.12] font-semibold tracking-[-0.02em] text-ink italic sm:text-[1.5rem]">
          {entry.title}
        </strong>
        <svg viewBox="0 0 120 10" fill="none" className="mt-3 h-2.5 w-24 text-ink/55" aria-hidden="true">
          <path d="M2 7Q58 1 118 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mx-auto my-auto grid aspect-square w-[72%] place-items-center bg-[#d7cbb4]/75">
        <BookEmblem type={entry.emblem} />
      </div>
    </div>
  );
}

export function FeatureShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  });

  // 3 turning leaves across 4 spreads
  const leaf0 = useTransform(smooth, [0.06, 0.3], [0, -178]);
  const leaf1 = useTransform(smooth, [0.38, 0.62], [0, -178]);
  const leaf2 = useTransform(smooth, [0.7, 0.94], [0, -178]);

  const spread0Opacity = useTransform(smooth, [0.3, 0.32], [1, 0]);
  const spread1Opacity = useTransform(smooth, [0.62, 0.64], [1, 0]);
  const spread2Opacity = useTransform(smooth, [0.94, 0.96], [1, 0]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(FEATURES.length - 1, Math.floor(latest * FEATURES.length));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  const leaves = [leaf0, leaf1, leaf2];
  const spreadOpacities = [spread0Opacity, spread1Opacity, spread2Opacity];
  const active = FEATURES[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="method-run"
      id="features"
      aria-labelledby="features-title"
      style={{ height: `${FEATURES.length * 100}vh` }}
    >
      <h2 id="features-title" className="method-label">
        Every feature, page by page.
      </h2>
      <div className="method-sticky">
        <div className="method-ghosts" aria-hidden="true">
          <m.p
            key={activeIndex}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="method-ghost"
          >
            {formatStep(activeIndex)}
          </m.p>
        </div>

        <div className="method-book-stage">
          <div className="method-book" aria-hidden="true">
            <div className="open-book editorial-book">
              <div className="open-book-cover editorial-cover" />
              <div className="open-book-spine" />
              {FEATURES.map((entry, index) => {
                const next = FEATURES[index + 1];
                const leafRotate = leaves[index];
                const spreadOpacity = spreadOpacities[index];

                return (
                  <m.div
                    className="open-book-spread"
                    key={entry.title}
                    style={{
                      zIndex: FEATURES.length - index,
                      ...(spreadOpacity ? { opacity: spreadOpacity } : {}),
                    }}
                  >
                    <LeftPage entry={entry} />
                    {next && leafRotate ? (
                      <m.div className="page-leaf" style={{ rotateY: leafRotate }}>
                        <div className="page-leaf-face page-leaf-front editorial-right-page">
                          <RightPage entry={entry} />
                        </div>
                        <div className="page-leaf-face page-leaf-back editorial-left-page">
                          <LeftPage entry={next} />
                        </div>
                      </m.div>
                    ) : (
                      <div className="open-book-page editorial-right-page">
                        <RightPage entry={entry} />
                      </div>
                    )}
                  </m.div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="method-detail">
          <p className="method-eyebrow">
            IN THE APP · {formatStep(activeIndex)} / {LAST}
          </p>
          <p className="font-display text-[2.5rem] leading-[0.98] font-bold tracking-[-0.04em] text-paper sm:text-[3.5rem] lg:text-[4rem]">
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
            <p className="font-mono text-caption tracking-[0.16em] text-gold uppercase">{active.title}</p>
            <p className="mt-2 max-w-md font-display text-[1.25rem] leading-[1.3] font-semibold text-paper">
              {active.headline}
            </p>
          </m.div>
        </div>

        <p className="method-scroll-cue">
          SCROLL TO TURN THE PAGES <span>↓</span>
        </p>
      </div>
    </section>
  );
}
