/**
 * Single source of truth for every bank fact on the website.
 * A null value hides the line, row or button that uses it.
 * [CONFIRM] marks drafts the bank must approve.
 */

export type Tier = {
  name: string;
  needs: string;
  /** Naira. null = no limit. */
  singleDeposit: number | null;
  maxBalance: number | null;
  dailySend: number | null;
};

export type SocialId = "x" | "instagram" | "facebook" | "linkedin" | "whatsapp";

export type Site = {
  legalName: string;
  shortName: string;
  brandName: string;
  tagline: string;
  ndicCoverNaira: number;
  headOffice: string;
  mapUrl: string | null;
  officeHours: string | null;
  phone: string | null;
  freezeLinePhone: string | null;
  email: string;
  complaintsEmail: string;
  privacyEmail: string;
  supportHours: string | null;
  website: string;
  socials: Record<SocialId, string | null>;
  launchAt: string | null;
  launchFallbackText: string;
  appLinks: { android: string | null; ios: string | null };
  features: { interbankTransfers: boolean; bills: boolean; savingsGoals: boolean; loans: boolean };
  savingsInterest: { ratePa: number; paid: string } | null;
  minimumAge: number;
  tiers: Tier[];
  fees: { smsAlert: number | null };
  lastUpdated: { privacy: string; terms: string; cookies: string; fees: string };
};

export const site: Site = {
  legalName: "NIMCOS Microfinance Bank Limited",
  shortName: "NIMCOS Microfinance Bank",
  brandName: "NIMCOS MFB",
  tagline: "Cleared for more.",
  ndicCoverNaira: 2_000_000,
  headOffice: "NIS Headquarters, Nnamdi Azikiwe International Airport Road, Sauka, Abuja, FCT",
  mapUrl: null, // [CONFIRM] Google Maps link to the office
  officeHours: "Monday to Friday, 8:00am to 5:00pm (closed on public holidays)", // [CONFIRM]
  phone: "0910 023 2009",
  freezeLinePhone: "0910 023 2009", // same line for lost phones and fraud until a 24/7 line exists
  email: "hello@nimcosmfb.com",
  complaintsEmail: "hello@nimcosmfb.com", // [CONFIRM] switch to complaints@ when created
  privacyEmail: "hello@nimcosmfb.com", // [CONFIRM] switch to dpo@ when created
  supportHours: "Monday to Friday, 8:00am to 5:00pm", // [CONFIRM]
  website: "https://nimcosmfb.com",
  socials: { x: null, instagram: null, facebook: null, linkedin: null, whatsapp: null }, // only real, bank-controlled accounts
  // `||` so an env var that is present but empty counts as unset.
  launchAt: process.env.NEXT_PUBLIC_LAUNCH_AT || null,
  launchFallbackText: "Opening January 2027",
  appLinks: {
    android: process.env.NEXT_PUBLIC_PLAY_URL || null,
    ios: process.env.NEXT_PUBLIC_APPSTORE_URL || null,
  },
  features: { interbankTransfers: false, bills: true, savingsGoals: true, loans: false },
  savingsInterest: null, // [CONFIRM] e.g. { ratePa: 5, paid: "monthly" }
  minimumAge: 18, // [CONFIRM]
  // [CONFIRM] compliance officer signs off all figures
  tiers: [
    {
      name: "Tier 1",
      needs: "BVN or NIN, phone number and a face check",
      singleDeposit: 50_000,
      maxBalance: 300_000,
      dailySend: 50_000,
    },
    {
      name: "Tier 2",
      needs:
        "Tier 1, plus a valid government ID (NIN slip, international passport, driver's licence or voter's card)",
      singleDeposit: 100_000,
      maxBalance: 500_000,
      dailySend: 200_000,
    },
    {
      name: "Tier 3",
      needs:
        "Tier 2, plus proof of address (utility bill or bank statement from the last 3 months) and your signature",
      singleDeposit: null,
      maxBalance: null,
      dailySend: 5_000_000,
    },
  ],
  fees: { smsAlert: null }, // [CONFIRM]
  lastUpdated: { privacy: "2026-12-22", terms: "2026-12-22", cookies: "2026-12-22", fees: "2026-12-22" },
};

export const formatNaira = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

/** "0910 023 2009" -> "tel:+2349100232009" */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "").replace(/^0/, "+234")}`;

export const formatDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(isoDate),
  );

export const hasAppLinks = Boolean(site.appLinks.android || site.appLinks.ios);

const cover = formatNaira(site.ndicCoverNaira);

export const regulatory = {
  statement: `${site.legalName} is licensed and regulated by the Central Bank of Nigeria to provide microfinance banking services. Deposits are insured by the Nigeria Deposit Insurance Corporation (NDIC) up to ${cover} per depositor.`,
  cbn: "Licensed and regulated by the Central Bank of Nigeria.",
  ndic: `Deposits insured by the NDIC up to ${cover} per depositor.`,
};

export const savingsInterestText = site.savingsInterest
  ? `Your savings earn ${site.savingsInterest.ratePa}% a year, worked out daily and paid ${site.savingsInterest.paid}.`
  : "Interest rates will be published here before launch.";

/** Short form of the head office, for places where the full address is too long. */
export const officeShort = "NIS Headquarters, Sauka";

/** Where customers can escalate a complaint we haven't resolved. */
export const cbnConsumerProtection = {
  email: "cpd@cbn.gov.ng",
  address:
    "the Director, Consumer Protection Department, Central Bank of Nigeria, Central Business District, Abuja",
};

/** Service promises and notice periods quoted on more than one page. */
export const commitments = {
  emailReply: "1 working day",
  complaintAcknowledged: "24 hours", // [CONFIRM]
  complaintResolved: "2 weeks",
  changeNotice: "30 days",
};

/** Government stamp duty on transfers, in naira. */
export const stampDuty = { amount: 50, from: 10_000 };

export type Fee = { service: string; fee: string; interbank?: boolean };

// [CONFIRM] every figure; the CBN Guide to Charges sets the maximums
export const feeSchedule: Fee[] = [
  { service: "Opening and keeping an account", fee: "Free" },
  { service: "Transfer to another NIMCOS account", fee: "Free" },
  { service: "Transfer to another bank: up to ₦5,000", fee: "Free", interbank: true },
  { service: "Transfer to another bank: ₦5,001 to ₦50,000", fee: "₦10", interbank: true },
  { service: "Transfer to another bank: above ₦50,000", fee: "₦50", interbank: true },
  { 
    service: `Stamp duty (government), transfers of ${formatNaira(stampDuty.from)} or more`,
    fee: `${formatNaira(stampDuty.amount)}, paid by the sender`,
  },
  { service: "Airtime, data, electricity, TV", fee: "Free (biller's price only)" },
  { service: "Account statement", fee: "Free" },
  ...(site.fees.smsAlert === null
    ? []
    : [{ service: "SMS alerts", fee: `${formatNaira(site.fees.smsAlert)} per alert` }]),
];
