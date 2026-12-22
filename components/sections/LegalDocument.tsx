import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export type LegalSection = {
  heading: string;
  body: ReactNode;
};

type LegalDocumentProps = {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
  numbered?: boolean;
};

export function LegalDocument({ title, lastUpdated, sections, numbered = true }: LegalDocumentProps) {
  return (
    <article className="pt-32 pb-20 lg:pt-40 lg:pb-28">
      <Container className="grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-20">
        <header className="lg:col-span-2">
          <p className="font-mono text-caption tracking-[0.16em] text-gold-text uppercase">Legal</p>
          <h1 className="mt-4 font-display text-[2.25rem] leading-[1.1] font-bold tracking-[-0.03em] text-text sm:text-[3rem]">
            {title}
          </h1>
          <p className="mt-4 text-label text-muted">Last updated: {lastUpdated}</p>
        </header>

        <nav aria-label="On this page" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          <ol className="space-y-2 border-l border-line">
            {sections.map((section, index) => (
              <li key={section.heading}>
                <a
                  href={`#section-${index + 1}`}
                  className="-ml-px block border-l border-transparent pl-4 text-label text-muted hover:border-gold hover:text-text"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-2xl space-y-10">
          {sections.map((section, index) => (
            <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-28">
              <h2 className="font-display text-title font-bold tracking-[-0.02em] text-text">
                {numbered && `${index + 1}. `}
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-body leading-[1.7] text-muted [&_a]:font-semibold [&_a]:text-primary-text [&_a]:underline [&_a]:decoration-gold/60 [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
