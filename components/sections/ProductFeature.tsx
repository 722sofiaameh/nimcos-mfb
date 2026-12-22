import type { ReactNode } from "react";
import { Check } from "lucide-react";
import type { ScreenName } from "@/lib/screens";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { Reveal } from "@/components/ui/Reveal";

type ProductFeatureProps = {
  id?: string;
  eyebrow: string;
  title: string;
  body: ReactNode;
  points: string[];
  screen: ScreenName;
  reverse?: boolean;
  children?: ReactNode;
};

export function ProductFeature({ id, eyebrow, title, body, points, screen, reverse, children }: ProductFeatureProps) {
  return (
    <section id={id} className="scroll-mt-24 py-16 lg:py-24">
      <Container className="grid items-center gap-12 md:grid-cols-2 lg:gap-24">
        <Reveal className={cn(reverse && "md:order-2")}>
          <p className="font-mono text-caption tracking-[0.16em] text-gold-text uppercase">{eyebrow}</p>
          <h2 className="mt-4 max-w-md font-display text-[1.75rem] leading-[1.15] font-bold tracking-[-0.03em] text-balance text-text sm:text-[2.25rem]">
            {title}
          </h2>
          <div className="mt-4 max-w-md text-[1.0625rem] leading-[1.6] text-muted">{body}</div>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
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
          {children}
        </Reveal>
        <Reveal delay={0.1} className="relative flex justify-center">
          <div aria-hidden className="absolute inset-x-[10%] top-[12%] bottom-[12%] rounded-[2rem] bg-surface" />
          <PhoneFrame className="relative w-[min(68vw,17.5rem)]">
            <ScreenImage screen={screen} sizes="(min-width: 1600px) 17.5vw, (min-width: 768px) 280px, 68vw" />
          </PhoneFrame>
        </Reveal>
      </Container>
    </section>
  );
}
