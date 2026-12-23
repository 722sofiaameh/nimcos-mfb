import type { ReactNode } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageSquareWarning, Phone, type LucideIcon } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { commitments, site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmailLink, PhoneLink } from "@/components/ui/ContactLinks";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createMetadata({
  title: "Contact us",
  description: "Get help from NIMCOS: call, email or visit us, or report a problem with a transaction.",
  path: "/contact",
});

const cards: { icon: LucideIcon; title: string; content: ReactNode }[] = [
  ...(site.phone
    ? [
        {
          icon: Phone,
          title: "Call us",
          content: (
            <>
              <p>
                <PhoneLink phone={site.phone} />
              </p>
              {site.supportHours && <p>{site.supportHours}</p>}
            </>
          ),
        },
      ]
    : []),
  {
    icon: Mail,
    title: "Email",
    content: (
      <>
        <p>
          <EmailLink email={site.email} />
        </p>
        <p>We reply within {commitments.emailReply}.</p>
      </>
    ),
  },
  {
    icon: MapPin,
    title: "Visit us",
    content: (
      <>
        <p>{site.headOffice}</p>
        {site.officeHours && <p>{site.officeHours}</p>}
        {site.mapUrl && (
          <a href={site.mapUrl} className="font-semibold text-primary-text underline underline-offset-2">
            Open in Google Maps
          </a>
        )}
      </>
    ),
  },
  {
    icon: MessageSquareWarning,
    title: "Complaints",
    content: (
      <>
        <p>How to complain, and what happens next.</p>
        <ButtonLink href="/complaints" variant="text" arrow>
          Make a complaint
        </ButtonLink>
      </>
    ),
  },
];

const complaintSteps = [
  "Open the transaction in the app and tap Report a problem.",
  "Tell us what went wrong. We'll give you a reference straight away.",
  "Follow every update on your complaint in the app until it's resolved.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a person, not a maze."
        description="The fastest way to reach us is the chat in the app. You can also call or email us."
      />

      <section className="py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {cards.map((card) => (
                <li key={card.title} className="rounded-card border border-line p-6">
                  <IconTile icon={card.icon} />
                  <h2 className="mt-5 font-display text-heading font-semibold text-text">{card.title}</h2>
                  <div className="mt-2 space-y-2 text-body text-muted">{card.content}</div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-body text-muted">
              <Link
                href="/security#official-channels"
                className="underline decoration-gold/60 underline-offset-2 hover:text-text"
              >
                Only contact us through these channels.
              </Link>
            </p>

            <Reveal className="mt-14">
              <h2 className="font-display text-display font-bold tracking-[-0.03em] text-text">
                Something wrong with a payment?
              </h2>
              <ol className="mt-6 space-y-4">
                {complaintSteps.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-4 text-body text-text">
                    <span className="w-6 shrink-0 font-mono text-caption text-gold-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="flex items-start justify-center lg:justify-end">
            <PhoneFrame className="w-[min(68vw,17.5rem)]">
              <ScreenImage screen="chat" sizes="(min-width: 1600px) 17.5vw, (min-width: 1024px) 280px, 68vw" />
            </PhoneFrame>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
