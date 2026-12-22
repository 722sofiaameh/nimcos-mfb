import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { LaunchCountdown } from "@/components/ui/LaunchCountdown";
import { NotifyForm } from "@/components/ui/NotifyForm";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";
import { GuillocheRings } from "@/components/ui/GuillocheRings";
import { MrzLine } from "@/components/ui/MrzLine";
import { Reveal } from "@/components/ui/Reveal";

export function DownloadCta() {
  const notifyEndpoint = process.env.NOTIFY_ENDPOINT || process.env.NEXT_PUBLIC_NOTIFY_ENDPOINT || "";

  return (
    <section id="download" className="scroll-mt-24 pb-20 lg:pb-28">
      <Container>
        <div className="relative isolate grid overflow-hidden rounded-[1.75rem] bg-primary text-paper lg:grid-cols-[1.2fr_1fr]">
          <GuillocheRings className="absolute -top-1/3 -right-1/4 -z-10 w-[56.25rem] text-paper-line" />
          <div className="px-6 pt-12 pb-8 sm:px-12 lg:py-20">
            <MrzLine parts={["NIMCOS", "Download"]} className="text-paper-muted" />
            <h2 className="mt-5 max-w-md font-display text-[2.25rem] leading-[1.05] font-extrabold tracking-[-0.04em] text-balance sm:text-[3rem]">
              {siteConfig.comingSoon
                ? "Cleared for more. Coming soon to your phone."
                : "Cleared for more. Get the app."}
            </h2>
            <p className="mt-5 max-w-sm text-[1.0625rem] leading-[1.6] text-paper-muted">
              {siteConfig.comingSoon
                ? "NIMCOS is almost ready for Android and iPhone. Your account will take just a few minutes to open."
                : "Download NIMCOS for Android or iPhone and open your account in a few minutes."}
            </p>
            <LaunchCountdown variant="section" surface="dark" className="mt-8" />
            <NotifyForm endpoint={notifyEndpoint} className="mt-7" />
          </div>
          <Reveal className="mx-auto mt-6 h-[20rem] w-[15.625rem] sm:h-[23.75rem] lg:mt-0 lg:h-[27.5rem] lg:self-end">
            <PhoneFrame className="w-[15.625rem]">
              <ScreenImage screen="sent" sizes="(min-width: 1600px) 15.625vw, 250px" />
            </PhoneFrame>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
