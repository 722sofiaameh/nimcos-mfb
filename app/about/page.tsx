import { createMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { RegulatoryNotice } from "@/components/sections/RegulatoryNotice";
import { DownloadCta } from "@/components/sections/DownloadCta";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClearedStamp } from "@/components/ui/ClearedStamp";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createMetadata({
  title: "About us",
  description:
    "NIMCOS Microfinance Bank: trusted like the Service, fast like the new banks, and open to every Nigerian.",
  path: "/about",
});

const principles = [
  {
    title: "Trusted like the Service",
    body: "Banking is a promise. We keep it with clear rules, real security, and people you can reach when something goes wrong.",
  },
  {
    title: "Fast like the new banks",
    body: "Open an account in minutes, send money in seconds, and never queue in a banking hall for something your phone can do.",
  },
  {
    title: "Open to every Nigerian",
    body: "All you need is a BVN or NIN and a phone. Start small, and move up as your needs grow.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About NIMCOS"
        title="A bank you can trust, with an app that keeps up."
        description="NIMCOS Microfinance Bank brings the security of a regulated bank to the phone in your pocket."
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <SectionHeading eyebrow="Our office" title="Where to find us." />
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-[1.7] text-muted">
              <p>Our head office is at {site.headOffice}.</p>
              {site.officeHours && <p>Open {site.officeHours}.</p>}
              {site.mapUrl && (
                <p>
                  <a href={site.mapUrl} className="font-semibold text-primary-text underline underline-offset-2">
                    Open in Google Maps
                  </a>
                </p>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[1.75rem] bg-surface p-8 sm:p-10">
            <ClearedStamp date="Approved" />
            <h2 className="mt-8 font-display text-title font-bold tracking-[-0.02em] text-text">
              Why &ldquo;Cleared for more&rdquo;?
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.7] text-muted">
              &ldquo;Cleared&rdquo; is the word every traveller waits for at the border. For us it means approved,
              trusted and ready to go further. It&rsquo;s what we want every customer to feel when they open the app.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="What we stand for" title="Three promises we hold ourselves to." />
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {principles.map((principle, index) => (
              <li key={principle.title}>
                <Reveal delay={index * 0.1} className="border-t-2 border-gold pt-6">
                  <p className="font-mono text-caption text-gold-text">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-title font-bold tracking-[-0.02em] text-text">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-body text-muted">{principle.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <RegulatoryNotice />
      <DownloadCta />
    </>
  );
}
