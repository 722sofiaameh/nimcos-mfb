import type { CSSProperties } from "react";
import { hasAppLinks, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { LaunchCountdown, LaunchEyebrow } from "@/components/ui/LaunchCountdown";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { ClearedStamp } from "@/components/ui/ClearedStamp";
import { GuillocheRings } from "@/components/ui/GuillocheRings";
import { Parallax } from "@/components/ui/Parallax";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-44 lg:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <p
            className="animate-rise inline-flex items-center gap-2 rounded-full bg-success-surface px-3 py-1.5 font-mono text-caption font-medium tracking-[0.12em] text-primary-text uppercase"
            style={delay(0)}
          >
            <span aria-hidden className="size-1.5 rounded-full bg-gold" />
            <LaunchEyebrow />
          </p>
          <h1
            className="animate-lift mt-6 font-display text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-text sm:text-[3.75rem] lg:text-[4.25rem] xl:whitespace-nowrap"
            style={delay(60)}
          >
            Cleared for more.
          </h1>
          <p
            className="animate-rise mt-6 max-w-md text-[1.125rem] leading-[1.6] text-pretty text-muted"
            style={delay(140)}
          >
            Open a NIMCOS account on your phone with your BVN or NIN. Send money, pay bills and save towards what
            matters, all in one app you can trust.
          </p>
          {/* [CONFIRM] who can open accounts */}
          <p className="animate-rise mt-4 max-w-md text-body text-muted" style={delay(180)}>
            Open to anyone {site.minimumAge} or older with a BVN or NIN. Built with the Nigeria Immigration Service family
            in mind.
          </p>
          <div className="animate-rise mt-9" style={delay(220)}>
            <LaunchCountdown variant="hero" />
          </div>
        </div>

        <div className="relative mx-auto aspect-[5/6] w-full max-w-[28.75rem]">
          <GuillocheRings className="absolute top-1/2 left-1/2 w-[150%] -translate-x-1/2 -translate-y-1/2 text-line" />

          <Parallax distance={36} className="absolute top-[14%] right-0 w-[46%]">
            <div className="animate-rise rotate-[7deg]" style={delay(380)}>
              <PhoneFrame>
                <ScreenImage screen="goal" sizes="(min-width: 1600px) 13.25vw, (min-width: 1024px) 212px, 46vw" decorative />
              </PhoneFrame>
            </div>
          </Parallax>

          <div className="animate-rise absolute top-0 left-[6%] w-[56%]" style={delay(200)}>
            <div className="animate-float" style={delay(1200)}>
              <PhoneFrame>
                <ScreenImage screen="home" sizes="(min-width: 1600px) 16.125vw, (min-width: 1024px) 258px, 56vw" eager />
              </PhoneFrame>
            </div>
          </div>

          <ClearedStamp
            date={hasAppLinks ? "Now live" : "Coming soon"}
            className="animate-stamp absolute bottom-[8%] left-[44%] shadow-card"
            style={delay(950)}
          />
        </div>
      </Container>
    </section>
  );
}
