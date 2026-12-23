import type { ReactNode } from "react";
import { createMetadata } from "@/lib/metadata";
import { cbnConsumerProtection, commitments, site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { EmailLink, PhoneLink } from "@/components/ui/ContactLinks";
import { Container } from "@/components/ui/Container";

export const metadata = createMetadata({
  title: "Complaints",
  description: "How to make a complaint to NIMCOS MFB, how long it takes, and how to escalate it to the Central Bank of Nigeria.",
  path: "/complaints",
});

const steps: { title: string; body: ReactNode }[] = [
  {
    title: "Tell us.",
    body: (
      <>
        In the app, open the transaction and tap Report a problem, or use Get help. You can also email{" "}
        <EmailLink email={site.complaintsEmail} />
        {site.phone && (
          <>
            , call <PhoneLink phone={site.phone} />
          </>
        )}{" "}
        or visit our office.
      </>
    ),
  },
  {
    title: "Get a reference.",
    // [CONFIRM] 24-hour acknowledgement
    body: `We acknowledge every complaint within ${commitments.complaintAcknowledged} and give you a reference number to track it.`,
  },
  {
    title: "We resolve it.",
    body: `We aim to resolve complaints within ${commitments.complaintResolved} and will keep you updated until it's closed.`,
  },
  {
    title: "If you're not satisfied.",
    body: (
      <>
        If we haven&rsquo;t resolved your complaint within {commitments.complaintResolved}, or you&rsquo;re unhappy with our answer, you can
        escalate it to the Central Bank of Nigeria&rsquo;s Consumer Protection Department: email{" "}
        <EmailLink email={cbnConsumerProtection.email} />, or write to {cbnConsumerProtection.address}. Please include
        your complaint reference.
      </>
    ),
  },
];

export default function ComplaintsPage() {
  return (
    <>
      <PageHero
        eyebrow="Complaints"
        title="If something's gone wrong, we'll put it right."
        description="Here's how to tell us, what happens next, and where to go if you're not happy with our answer."
      />
      <section className="py-16 lg:py-24">
        <Container>
          <ol className="max-w-3xl divide-y divide-line border-y border-line">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-baseline gap-5 py-8 sm:gap-8">
                <span className="w-6 shrink-0 font-mono text-caption text-gold-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-title font-bold tracking-[-0.02em] text-text">{step.title}</h2>
                  <p className="mt-3 text-[1.0625rem] leading-[1.7] text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
