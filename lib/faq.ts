export type Faq = {
  question: string;
  answer: string;
  featured?: boolean;
};

export type FaqGroup = {
  title: string;
  items: Faq[];
};

export const faqGroups: FaqGroup[] = [
  {
    title: "Getting started",
    items: [
      {
        question: "When can I download the app?",
        answer:
          "Very soon. We are finishing the last checks before NIMCOS goes live on Google Play and the App Store. TODO: launch date.",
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
          "Every account has a tier that sets how much you can hold, send and receive. You start on a lower tier and move up by adding more details in the app. Tier 3 needs proof of address, a valid ID and your signature. TODO: requirements and limits for each tier.",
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
        answer: "TODO: savings interest rate and how it is paid.",
      },
    ],
  },
  {
    title: "Payments and bills",
    items: [
      {
        question: "Can I send money to other banks?",
        answer:
          "Yes. You can send to any NIMCOS account and to accounts at other Nigerian banks. We show you the name on the account before you confirm, so you know the money is going to the right person.",
        featured: true,
      },
      {
        question: "Which bills can I pay?",
        answer:
          "Airtime and data for MTN, Airtel, Glo and 9mobile, prepaid and postpaid electricity, and TV subscriptions. Your electricity token shows in the app, ready to copy or share.",
      },
      {
        question: "How much does a transfer cost?",
        answer: "TODO: transfer fees and stamp duty.",
      },
      {
        question: "What happens if a transfer fails?",
        answer:
          "If the other bank doesn't respond in time, the transfer fails and the money is returned to your account. You can see each step of a transfer in its details.",
      },
    ],
  },
  {
    title: "Security",
    items: [
      {
        question: "What if I lose my phone?",
        answer:
          "Call us straight away so we can freeze your account. From another phone you can also sign out of every device. TODO: confirm the freeze line number.",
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
        featured: true,
      },
    ],
  },
];

export const featuredFaqs = faqGroups.flatMap((group) => group.items.filter((item) => item.featured));
