import { site, telHref } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const tips = [
  {
    title: "Never share your PIN or codes",
    body: "Not your passcode, not your transaction PIN, not the codes we text you. Not even with someone who says they work for NIMCOS.",
  },
  {
    title: "Check the name before you send",
    body: "We always show the name on the account. If it isn't who you expected, stop.",
  },
  {
    title: "Only download from official stores",
    body: "Get NIMCOS from Google Play or the App Store. Never from a link someone sends you.",
  },
  {
    title: "Keep your phone up to date",
    body: "Install software updates when they arrive, and lock your phone with a passcode or your face.",
  },
];

export function SafetyTips() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Staying safe"
            title="Four habits that stop most fraud."
            description="Scammers rely on pressure and urgency. Take your time. A real bank will never rush you."
          />
          <div className="mt-8 rounded-card border border-line bg-bg p-6">
            <p className="font-display text-heading font-semibold text-text">Think someone has your details?</p>
            <p className="mt-2 text-body text-muted">
              {site.freezeLinePhone ? (
                <>
                  Call us on{" "}
                  <a href={telHref(site.freezeLinePhone)} className="font-semibold whitespace-nowrap text-primary-text">
                    {site.freezeLinePhone}
                  </a>{" "}
                  or freeze your account in the app under Profile, then Security.
                </>
              ) : (
                "Freeze your account in the app under Profile, then Security."
              )}{" "}
              Freezing stops all payments straight away.
            </p>
          </div>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2">
          {tips.map((tip, index) => (
            <li key={tip.title}>
              <Reveal delay={(index % 2) * 0.08} className="h-full rounded-card bg-bg p-6 shadow-card">
                <p className="font-mono text-caption text-gold-text">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-heading font-semibold text-text">{tip.title}</h3>
                <p className="mt-2 text-body text-muted">{tip.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
