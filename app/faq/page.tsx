import { faqGroups } from "@/lib/faq";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { DownloadCta } from "@/components/sections/DownloadCta";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata = createMetadata({
  title: "Frequently asked questions",
  description:
    "Answers about opening a NIMCOS account, tiers and limits, transfers, bills, savings, security and getting help.",
  path: "/faq",
});

const slug = (title: string) => title.toLowerCase().replaceAll(" ", "-");

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.items
      .filter((item) => !item.answer.includes("TODO"))
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered plainly."
        description="Can't find what you're looking for? Chat with us in the app or get in touch."
      />

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[13.75rem_1fr] lg:gap-20">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((group) => (
                <li key={group.title}>
                  <a
                    href={`#${slug(group.title)}`}
                    className="inline-block rounded-full bg-surface px-4 py-2 text-label font-semibold text-text lg:bg-transparent lg:px-0 lg:text-muted lg:hover:text-text"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-16">
            {faqGroups.map((group) => (
              <section key={group.title} id={slug(group.title)} className="scroll-mt-28">
                <h2 className="mb-4 font-mono text-caption tracking-[0.16em] text-gold-text uppercase">
                  {group.title}
                </h2>
                <Accordion items={group.items} />
              </section>
            ))}
            <ButtonLink href="/contact" variant="secondary" arrow>
              Still stuck? Contact us
            </ButtonLink>
          </div>
        </Container>
      </section>

      <DownloadCta />
    </>
  );
}
