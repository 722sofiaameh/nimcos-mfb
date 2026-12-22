"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/lib/navigation";
import { hasAppLinks } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { LaunchCountdown } from "@/components/ui/LaunchCountdown";

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 8);
    setHidden(y > 160 && y > previous);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease }}
      >
        <LaunchCountdown variant="bar" />
        <div className="relative">
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 border-b border-line bg-bg/90 backdrop-blur-md transition-opacity duration-300",
              scrolled || menuOpen ? "opacity-100" : "opacity-0",
            )}
          />
          <Container className="relative flex h-16 items-center justify-between gap-6 lg:h-20">
            <Link href="/" className="rounded-[0.625rem]">
              <Logo />
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="group relative py-2 text-label font-semibold text-muted transition-opacity hover:text-text aria-[current=page]:text-text"
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gold transition-transform duration-300 ease-out-soft group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <ButtonLink href="/#download" className="h-10 px-5 text-label max-sm:hidden">
                Get the app
              </ButtonLink>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full bg-surface text-text lg:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
              </button>
            </div>
          </Container>
        </div>
      </m.header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-bg lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease }}
          >
            <Container className="flex min-h-full flex-col justify-between gap-10 pt-6 pb-10">
              <nav aria-label="Mobile">
                <ul>
                  {mainNav.map((item, index) => (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease, delay: 0.05 + index * 0.04 }}
                      className="border-b border-line"
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className="block py-4 font-display text-[1.5rem] font-bold tracking-[-0.02em] text-text aria-[current=page]:text-primary-text"
                      >
                        {item.label}
                      </Link>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <div>
                <p className="mb-4 text-label text-muted">
                  {hasAppLinks ? "Get the NIMCOS app." : "The app is coming soon."}
                </p>
                {hasAppLinks ? <StoreBadges /> : <ButtonLink href="/#download">Notify me at launch</ButtonLink>}
              </div>
            </Container>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
