"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";

const CENTER = 100;
const FACE_RADIUS = 86;

const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

// Rounded so server and browser trig produce identical markup.
const round = (value: number) => Math.round(value * 1000) / 1000;

function polar(index: number, radius: number) {
  const angle = (index * 6 - 90) * (Math.PI / 180);
  return {
    x: round(CENTER + Math.cos(angle) * radius),
    y: round(CENTER + Math.sin(angle) * radius),
  };
}

const TICKS = Array.from({ length: 60 }, (_, index) => {
  const hour = index % 5 === 0;
  const quarter = index % 15 === 0;
  const outer = FACE_RADIUS - 5;
  const inner = quarter ? outer - 12 : hour ? outer - 10 : outer - 5.5;
  return { index, hour, quarter, inner: polar(index, inner), outer: polar(index, outer) };
});

const CHAPTERS = [
  {
    title: "Your money stays in your name.",
    body: "Accounts are opened against your verified identity. Balances and payments are yours to see, any time, in the app.",
  },
  {
    title: "We never ask for your PIN.",
    body: "Not by phone, SMS, WhatsApp or email. If someone asks for a PIN, password or one-time code, it is not NIMCOS MFB.",
  },
  {
    title: "Identity is checked once, properly.",
    body: "A phone number, your BVN or NIN, and a selfie. Higher limits ask for a valid ID and proof of address. Nothing is decided off a handshake.",
  },
  {
    title: "Customer data stays in Nigeria.",
    body: "Records, backups and keys are kept in-country. We share data only when a payment, a credit check or the law requires it.",
  },
];

const formatStep = (index: number) => String(index + 1).padStart(2, "0");
const LAST = formatStep(CHAPTERS.length - 1);

export function TrustClock() {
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

  // Quarter-hour sweeps matching nims: 11:00 -> 11:15 -> 11:30 -> 11:45 -> 12:00
  const minuteRotate = useTransform(
    smooth,
    [0, 0.215, 0.285, 0.465, 0.535, 0.715, 0.785, 0.93, 1],
    [0, 0, 90, 90, 180, 180, 270, 270, 360],
  );
  const hourRotate = useTransform(
    smooth,
    [0, 0.215, 0.285, 0.465, 0.535, 0.715, 0.785, 0.93, 1],
    [330, 330, 337.5, 337.5, 345, 345, 352.5, 352.5, 360],
  );
  const meterScaleY = useTransform(smooth, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(CHAPTERS.length - 1, Math.floor(latest * CHAPTERS.length));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  const active = CHAPTERS[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="manifesto-run"
      id="security-manifesto"
      aria-labelledby="security-manifesto-title"
      style={{ height: `${CHAPTERS.length * 100}vh` }}
    >
      <div className="manifesto-sticky">
        <div className="manifesto">
          <div className="manifesto-rail">
            <span>SECURITY</span>
          </div>
          <div className="manifesto-progress" aria-hidden="true">
            <m.i style={{ scaleY: meterScaleY }} />
          </div>

          <div className="manifesto-clock" aria-hidden="true">
            <span className="manifesto-clock-halo" />
            <svg viewBox="0 0 200 200">
              <circle className="manifesto-clock-face" cx={CENTER} cy={CENTER} r={FACE_RADIUS} />
              {TICKS.map((tick) => (
                <line
                  key={tick.index}
                  className={
                    tick.quarter
                      ? "manifesto-clock-tick is-quarter"
                      : tick.hour
                        ? "manifesto-clock-tick is-hour"
                        : "manifesto-clock-tick"
                  }
                  x1={tick.inner.x}
                  y1={tick.inner.y}
                  x2={tick.outer.x}
                  y2={tick.outer.y}
                />
              ))}
              {HOURS.map((hour) => {
                const spot = polar(hour * 5, hour === 12 ? 56 : 58);
                const role = hour === 12 ? "is-noon" : hour % 3 === 0 ? "is-quarter" : "";
                return (
                  <text key={hour} className={role} x={spot.x} y={spot.y}>
                    {hour}
                  </text>
                );
              })}
              <text className="manifesto-clock-brand" x={CENTER} y={134}>
                NIMCOS
              </text>
              <g transform="translate(100 100)">
                <m.g className="manifesto-clock-hour" style={{ rotate: hourRotate }}>
                  <circle cx={0} cy={0} r={72} fill="transparent" />
                  <line x1={0} y1={10} x2={0} y2={-42} />
                </m.g>
                <m.g className="manifesto-clock-minute" style={{ rotate: minuteRotate }}>
                  <circle cx={0} cy={0} r={72} fill="transparent" />
                  <line x1={0} y1={14} x2={0} y2={-70} />
                </m.g>
              </g>
              <circle className="manifesto-clock-pin" cx={CENTER} cy={CENTER} r="6.5" />
              <circle cx={CENTER} cy={CENTER} r="2.2" fill="#121a16" />
            </svg>
          </div>

          <m.article
            key={active.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="manifesto-chapter"
          >
            <p className="manifesto-index">
              {formatStep(activeIndex)} / {LAST}
            </p>
            <h2 id="security-manifesto-title">{active.title}</h2>
            <p>{active.body}</p>
          </m.article>

          <p className="manifesto-note">
            KEEP SCROLLING <span>↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
