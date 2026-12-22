import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createMetadata({
  title: "Contact us",
  description: "Get help from NIMCOS: chat in the app, call or email us, or report a problem with a transaction.",
  path: "/contact",
});

const channels: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: MessageCircle, label: "In the app", value: "Open Get help, then Chat with us" },
  { icon: Phone, label: "Call us", value: siteConfig.contact.phone },
  { icon: Mail, label: "Email", value: siteConfig.contact.email },
  { icon: Clock, label: "Hours", value: siteConfig.contact.hours },
  { icon: MapPin, label: "Head office", value: siteConfig.contact.address },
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
        <Container className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {channels.map((channel) => (
                <li key={channel.label} className="flex items-center gap-5 py-5">
                  <IconTile icon={channel.icon} />
                  <div>
                    <p className="font-mono text-caption tracking-[0.16em] text-muted uppercase">{channel.label}</p>
                    <p className="mt-1 font-display text-heading font-semibold text-text">{channel.value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Reveal className="mt-14">
              <h2 className="font-display text-display font-bold tracking-[-0.03em] text-text">
                Something wrong with a payment?
              </h2>
              <ol className="mt-6 space-y-4">
                {complaintSteps.map((step, index) => (
                  <li key={step} className="flex gap-4 text-body text-text">
                    <span className="font-mono text-caption text-gold-text">{String(index + 1).padStart(2, "0")}</span>
                    {step}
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
