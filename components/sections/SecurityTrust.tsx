import { BellRing, Fingerprint, KeyRound, ShieldOff, Smartphone, Snowflake, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

const securityFeatures: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Fingerprint, title: "Passcode and Face ID", body: "Your 6-digit passcode or your face opens the app." },
  {
    icon: KeyRound,
    title: "A PIN for every payment",
    body: "Money only moves when you enter your 4-digit transaction PIN.",
  },
  {
    icon: Smartphone,
    title: "Only phones you trust",
    body: "See every phone signed in to your account and remove any you don't know. A new phone has to be verified first.",
  },
  {
    icon: Snowflake,
    title: "Freeze in an emergency",
    body: "Lost your phone? Restrict your account straight away and nothing can leave it.",
  },
  { icon: BellRing, title: "Alerts that stay on", body: "Security alerts by SMS can't be switched off." },
  {
    icon: ShieldOff,
    title: "Unsafe phones blocked",
    body: "NIMCOS won't run on rooted or jailbroken phones, where other apps can read what you type.",
  },
];

export function SecurityTrust() {
  return (
    <section className="overflow-hidden bg-band py-20 text-paper lg:py-32">
      <Container className="grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            tone="light"
            eyebrow="Security"
            title="Your money stays yours."
            description="Security isn't a settings page we added at the end. It's in every step, from the first time you open the app."
          />
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {securityFeatures.map((feature, index) => (
              <li key={feature.title} className="border-t border-paper-line">
                <Reveal delay={(index % 2) * 0.08} className="flex gap-4 py-6">
                  <IconTile icon={feature.icon} tone="band" />
                  <div>
                    <h3 className="font-display text-heading font-semibold">{feature.title}</h3>
                    <p className="mt-1 text-label text-paper-muted">{feature.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <ButtonLink href="/security" variant="textLight" arrow className="mt-6">
            How we keep you safe
          </ButtonLink>
        </div>

        <div className="relative mx-auto w-full max-w-[21.25rem]">
          <Parallax distance={40}>
            <PhoneFrame className="mx-auto w-[min(72vw,18.125rem)] ring-1 ring-paper-line">
              <ScreenImage screen="security" sizes="(min-width: 1600px) 18.125vw, (min-width: 1024px) 290px, 72vw" />
            </PhoneFrame>
          </Parallax>
          <div className="relative z-10 -mt-16 rounded-card border border-paper-line bg-band-raised p-5">
            <p className="font-mono text-caption tracking-[0.16em] text-gold uppercase">Regulated</p>
            <p className="mt-2 text-label">
              {siteConfig.legalName} is licensed by the Central Bank of Nigeria. {siteConfig.regulatory.cbnLicence}.
            </p>
            <p className="mt-2 text-label text-paper-muted">{siteConfig.regulatory.ndic}.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
