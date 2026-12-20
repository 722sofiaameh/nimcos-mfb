import { featuredFaqs } from "@/lib/faq";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function FaqSection() {
  return (
    <section className="py-20 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="FAQ" title="Questions people ask us." />
          <ButtonLink href="/faq" variant="text" arrow className="mt-6">
            See all questions
          </ButtonLink>
        </div>
        <Accordion items={featuredFaqs} />
      </Container>
    </section>
  );
}
