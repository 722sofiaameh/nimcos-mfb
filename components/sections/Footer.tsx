import Link from "next/link";
import { cacheLife } from "next/cache";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { MrzLine } from "@/components/ui/MrzLine";
import { StoreButtons } from "@/components/ui/StoreButtons";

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
              Personal banking on your phone. {siteConfig.tagline}
            </p>
            <StoreButtons tone="light" className="mt-8" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {siteConfig.footerNav.map((group) => (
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

        <div className="mt-16 space-y-3 border-t border-paper-line pt-8 text-caption text-paper-muted">
          <p>
            {siteConfig.legalName} is licensed by the Central Bank of Nigeria ({siteConfig.regulatory.cbnLicence}).{" "}
            {siteConfig.regulatory.ndic}.
          </p>
          <p>
            © <CopyrightYear /> {siteConfig.legalName}. {siteConfig.regulatory.rcNumber}.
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
