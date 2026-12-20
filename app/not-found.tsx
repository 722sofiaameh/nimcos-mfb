import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MrzLine } from "@/components/ui/MrzLine";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-32 pb-20">
      <Container>
        <MrzLine parts={["NIMCOS", "Page not found", "404"]} className="text-muted" />
        <h1 className="mt-6 max-w-xl font-display text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.04em] text-text sm:text-[3.5rem]">
          This page didn&rsquo;t clear.
        </h1>
        <p className="mt-5 max-w-md text-[1.0625rem] text-muted">
          The link may be old, or the address may have a typo. Let&rsquo;s get you back on track.
        </p>
        <ButtonLink href="/" arrow className="mt-8">
          Go to the home page
        </ButtonLink>
      </Container>
    </section>
  );
}
