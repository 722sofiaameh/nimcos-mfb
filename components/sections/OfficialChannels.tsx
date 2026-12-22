import type { ReactNode } from "react";
import { site, type SocialId } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { EmailLink, PhoneLink } from "@/components/ui/ContactLinks";
import { SectionHeading } from "@/components/ui/SectionHeading";

const socialNames: Record<SocialId, string> = {
  x: "X",
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
};

const linkClass = "font-semibold text-primary-text underline decoration-gold/60 underline-offset-2";

const channels: { label: string; value: ReactNode }[] = [
  {
    label: "Website",
    value: (
      <a href={site.website} className={linkClass}>
        {new URL(site.website).host}
      </a>
    ),
  },
  ...(site.phone ? [{ label: "Phone", value: <PhoneLink phone={site.phone} /> }] : []),
  { label: "Email", value: <EmailLink email={site.email} /> },
  ...(Object.keys(socialNames) as SocialId[]).flatMap((id) => {
    const url = site.socials[id];
    return url
      ? [
          {
            label: socialNames[id],
            value: (
              <a href={url} className={linkClass}>
                {url.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            ),
          },
        ]
      : [];
  }),
];

const promises = [
  "We will never ask for your passcode, transaction PIN or the codes we text you, by phone, SMS, WhatsApp or email.",
  "We will never ask you to move money to a 'safe account'.",
  `Our app is only on Google Play and the App Store, published by ${site.shortName}.`,
  "Staff will never ask to log into your app for you.",
];

export function OfficialChannels() {
  return (
    <section id="official-channels" className="scroll-mt-24 pb-20 lg:pb-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Official channels"
            title="How to know it's really us."
            description="Fraudsters copy bank names and logos. We will only ever contact you from the channels below. If someone contacts you any other way, stop and call us."
          />
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {channels.map((channel) => (
              <div key={channel.label} className="flex items-baseline gap-6 py-4">
                <dt className="w-24 shrink-0 font-mono text-caption tracking-[0.16em] text-muted uppercase">
                  {channel.label}
                </dt>
                <dd className="min-w-0 text-body break-words">{channel.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="divide-y divide-line self-center rounded-card bg-surface px-7 py-3">
          {promises.map((promise) => (
            <li key={promise} className="py-5 text-[1.0625rem] leading-[1.6] text-text">
              {promise}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
