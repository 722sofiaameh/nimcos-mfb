import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GuillocheRings } from "@/components/ui/GuillocheRings";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  visual?: ReactNode;
};

export function PageHero({ eyebrow, title, description, visual }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-32 pb-16 lg:pt-40 lg:pb-24">
      <GuillocheRings className="absolute -top-1/2 -right-1/3 w-[56.25rem] text-line lg:-right-1/4" />
      <Container
        className={cn(
          "relative",
          visual !== undefined && "grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-10",
        )}
      >
        <div className="animate-rise">
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
        </div>
        {visual && (
          <div className="animate-rise" style={{ "--delay": "150ms" } as CSSProperties}>
            {visual}
          </div>
        )}
      </Container>
    </section>
  );
}
