import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Sora } from "next/font/google";
import { siteDescription } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import "./globals.css";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.website),
  title: {
    default: `${site.brandName} | ${site.tagline}`,
    template: `%s | ${site.brandName}`,
  },
  description: siteDescription,
  applicationName: site.brandName,
  openGraph: {
    siteName: site.brandName,
    locale: "en_NG",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ea" },
    { media: "(prefers-color-scheme: dark)", color: "#06281c" },
  ],
};

const socialUrls = Object.values(site.socials).filter((url) => url !== null);

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.brandName,
  legalName: site.legalName,
  url: site.website,
  logo: `${site.website}/logos/nimcos-mark.svg`,
  address: { "@type": "PostalAddress", streetAddress: site.headOffice, addressCountry: "NG" },
  email: site.email,
  ...(site.phone && { telephone: telHref(site.phone).replace("tel:", "") }),
  ...(socialUrls.length > 0 && { sameAs: socialUrls }),
};

const themeScript = `(function(){try{var t=localStorage.getItem("nimcos-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;return;}document.documentElement.dataset.theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-NG"
      suppressHydrationWarning
      className={`${sora.variable} ${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-primary px-5 py-3 text-label font-semibold text-on-primary transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
