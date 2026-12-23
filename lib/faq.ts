import { launch } from "@/lib/launch";
import { formatNaira, hasAppLinks, officeShort, savingsInterestText, site, stampDuty } from "@/lib/site";

export type Faq = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
  featured?: boolean;
};

export type FaqGroup = {
  title: string;
  items: Faq[];
};

const opening = launch.longDateLabel ? `We open on ${launch.longDateLabel}` : site.launchFallbackText;
const startAnswer = hasAppLinks
  ? `We're open. Get the app, or visit our office in ${officeShort}, Abuja.`
  : `${opening} at our office in ${officeShort}, Abuja. The app follows soon after; leave your number or email on our home page and we'll tell you when it's ready.`;

export const faqGroups: FaqGroup[] = [
  {
    title: "Getting started",
    items: [
      {
        question: "When can I start?",
        answer: startAnswer,
        featured: true,
      },
      {
        question: "Who can open an account?", // [CONFIRM]
        answer: `Anyone ${site.minimumAge} or older living in Nigeria with a BVN or NIN and a phone number.`,
        featured: true,
      },
      {
        question: "What do I need to open an account?",
        answer:
          "Your BVN or NIN, a phone number you can receive texts on, and a phone with a working front camera for the face check. You don't need to visit a branch.",
        featured: true,
      },
      {
        question: "How long does it take?",
        answer:
          "A few minutes for most people. If you get interrupted, you can save your progress and pick up where you stopped with the code we text you.",
      },
      {
        question: "Why do you need a face check?",
        answer:
          "We match your face to the photo on your BVN or NIN record. It makes sure the person opening the account is the person the ID belongs to, so nobody can open an account in your name.",
      },
    ],
  },
  {
    title: "Your account and limits",
    items: [
      {
        question: "What are account tiers?",
        answer:
          "Every account sits on one of three levels that set how much you can hold and send. The more we verify, the more you can do, and you can move up at any time.",
        link: { href: "/personal#tiers", label: "See what each tier needs" },
        featured: true,
      },
      {
        question: "Can I change my daily sending limit?",
        answer:
          "Yes. You can lower or raise your daily sending limit in the app, up to the maximum for your tier. Changes to a higher limit may take a short while to apply.",
      },
      {
        question: "Can I get a statement?",
        answer: "Yes. Choose a date range in the app and we will send a PDF statement to your email address.",
      },
      {
        question: "Does my account pay interest?",
        answer: savingsInterestText,
      },
    ],
  },
  {
    title: "Payments and bills",
    items: [
      {
        question: "Can I send money to other banks?",
        answer: site.features.interbankTransfers
          ? "Yes. Send to any bank in Nigeria and see the receiver's name before you confirm."
          : "Not yet. You can send to any NIMCOS account instantly. Transfers to other Nigerian banks are coming soon.",
      },
      {
        question: "Which bills can I pay?",
        answer:
          "Airtime and data for MTN, Airtel, Glo and 9mobile, prepaid and postpaid electricity, and TV subscriptions. Your electricity token shows in the app, ready to copy or share.",
      },
      {
        question: "How much does a transfer cost?",
        answer:
          `Transfers between NIMCOS accounts are free. For other banks, see our fees page. Government stamp duty of ${formatNaira(stampDuty.amount)} applies to transfers of ${formatNaira(stampDuty.from)} or more.`,
        link: { href: "/fees", label: "Fees and charges" },
        featured: true,
      },
      ...(site.features.interbankTransfers
        ? [
            {
              question: "What happens if a transfer fails?",
              answer:
                "If a transfer to another bank fails, the money comes back to your account automatically. You can follow every step in the transfer details.",
            },
          ]
        : []),
    ],
  },
  {
    title: "Security",
    items: [
      {
        question: "What if I lose my phone?",
        answer: `${site.freezeLinePhone ? `Call us on ${site.freezeLinePhone} or sign` : "Sign"} out of all devices from another phone. Your money stays safe while your account is frozen.`,
        featured: true,
      },
      {
        question: "Is my money insured?",
        answer: `Yes. Deposits with ${site.brandName} are insured by the NDIC up to ${formatNaira(site.ndicCoverNaira)} per depositor.`,
        featured: true,
      },
      {
        question: "Will NIMCOS ever ask for my PIN?",
        answer:
          "No. Never share your passcode, transaction PIN or the codes we text you with anyone, including someone who says they work for NIMCOS.",
      },
      {
        question: "Why won't the app open on my phone?",
        answer:
          "NIMCOS doesn't run on rooted or jailbroken phones, because other apps on them can read what you type. Your account and money stay safe. Contact us if you think this is a mistake.",
      },
    ],
  },
  {
    title: "Getting help",
    items: [
      {
        question: "How do I reach you?",
        answer:
          "Open Get help in the app to chat with us. You can also report a problem with any transaction from its details screen, and follow your complaint with the reference we give you.",
      },
      {
        question: "Can I visit you?",
        answer: `Yes. We're at ${site.headOffice}${site.officeHours ? `, ${site.officeHours}` : ""}.`,
      },
      {
        question: "How do I make a complaint?",
        answer: "Tell us in the app, by email, by phone or at our office, and we'll give you a reference to track it.",
        link: { href: "/complaints", label: "How complaints work" },
      },
    ],
  },
];

export const featuredFaqs = faqGroups.flatMap((group) => group.items.filter((item) => item.featured));
