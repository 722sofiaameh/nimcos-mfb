import Link from "next/link";
import { cacheLife } from "next/cache";
import { footerNav } from "@/lib/navigation";
import { hasAppLinks, regulatory, site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { MrzLine } from "@/components/ui/MrzLine";
import { RegulatorBadges } from "@/components/ui/RegulatorBadges";
import { StoreBadges } from "@/components/ui/StoreBadges";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-band text-paper">
      <Container className="pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="inline-block rounded-[0.625rem]">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-xs text-body text-paper-muted">
              Personal banking on your phone. {site.tagline}
            </p>
            {hasAppLinks ? (
              <StoreBadges className="mt-8" />
            ) : (
              <ButtonLink href="/#download" variant="textLight" arrow className="mt-8">
                Tell me when the app is ready
              </ButtonLink>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="font-mono text-caption tracking-[0.16em] text-gold uppercase">{group.title}</h2>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-body text-paper-muted transition-opacity hover:text-paper">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <RegulatorBadges variant="inline" tone="light" className="mt-16 border-t border-paper-line pt-8" />
        <div className="mt-6 space-y-3 text-caption text-paper-muted">
          <p className="max-w-3xl">{regulatory.statement}</p>
          <p>
            © <CopyrightYear /> {site.legalName}.
          </p>
        </div>

        <MrzLine
          parts={["NIMCOS", "Microfinance Bank", "Cleared for more"]}
          className="mt-10 overflow-hidden text-paper-muted"
        />
      </Container>
    </footer>
  );
}
