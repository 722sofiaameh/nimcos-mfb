export type NavItem = {
  label: string;
  href: string;
};

export type Store = {
  name: string;
  href: string;
};

export type StoreId = "playStore" | "appStore";

export const siteConfig = {
  name: "NIMCOS MFB",
  legalName: "NIMCOS Microfinance Bank Ltd",
  // TODO: replace with the production domain before launch.
  url: "https://www.nimcosmfb.com",
  tagline: "Cleared for more.",
  description:
    "Open a NIMCOS account on your phone with your BVN or NIN. Send money, pay bills and save towards what matters.",

  // Set to false and fill in the store links below when the app goes live.
  comingSoon: true,
  stores: {
    playStore: { name: "Google Play", href: "" },
    appStore: { name: "App Store", href: "" },
  } satisfies Record<StoreId, Store>,

  nav: [
    { label: "Personal banking", href: "/personal" },
    { label: "Security", href: "/security" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],

  footerNav: [
    {
      title: "Banking",
      items: [
        { label: "Personal banking", href: "/personal" },
        { label: "Security", href: "/security" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of use", href: "/terms" },
      ],
    },
  ] satisfies { title: string; items: NavItem[] }[],

  contact: {
    email: "TODO: support email",
    phone: "TODO: support phone number",
    address: "TODO: head office address",
    hours: "TODO: support hours",
  },

  regulatory: {
    cbnLicence: "TODO: CBN licence number",
    ndic: "TODO: confirm NDIC deposit insurance wording",
    rcNumber: "TODO: RC number",
  },
};
