import { createMetadata } from "@/lib/metadata";
import { savingsInterestText, site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { AccountTiers } from "@/components/sections/AccountTiers";
import { ProductFeature } from "@/components/sections/ProductFeature";
import { DownloadCta } from "@/components/sections/DownloadCta";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";

export const metadata = createMetadata({
  title: "Personal banking",
  description:
    "A NIMCOS savings account you open on your phone. Send money, pay bills, save towards goals and keep track of every naira.",
  path: "/personal",
});

const { interbankTransfers, bills, savingsGoals } = site.features;
const eyebrow = (label: string, live: boolean) => (live ? label : `${label} · Coming soon`);

export default function PersonalPage() {
  return (
    <>
      <PageHero
        eyebrow="Personal banking"
        title="One account for the way you actually live."
        description="A NIMCOS savings account opens on your phone in minutes. From there you can send, pay, save and keep track of every naira."
        visual={
          <PhoneFrame className="mx-auto w-[min(64vw,16.875rem)] rotate-3">
            <ScreenImage screen="transactions" sizes="(min-width: 1600px) 16.875vw, (min-width: 1024px) 270px, 64vw" eager />
          </PhoneFrame>
        }
      />

      <AccountTiers />

      <ProductFeature
        eyebrow="Transfers"
        title={interbankTransfers ? "Send money to anyone, at any Nigerian bank." : "Send money to any NIMCOS account."}
        body={
          interbankTransfers
            ? "Send to any bank in Nigeria and see the receiver's name before you confirm."
            : "Send to any NIMCOS account instantly. Transfers to other Nigerian banks are coming soon."
        }
        points={[
          "Save beneficiaries and pay them again in two taps",
          "Follow each transfer from sent to received",
          ...(interbankTransfers
            ? [
                "If a transfer to another bank fails, the money comes back to your account automatically. You can follow every step in the transfer details.",
              ]
            : []),
        ]}
        screen={interbankTransfers ? "send" : "recipient"}
      />

      <ProductFeature
        reverse
        eyebrow={eyebrow("Bills and airtime", bills)}
        title="Recharge, top up and pay for light from one place."
        body="Airtime and data for MTN, Airtel, Glo and 9mobile. Prepaid and postpaid electricity. TV subscriptions. Pick a provider, confirm with your PIN, done."
        points={[
          "Quick amounts for the top-ups you buy most",
          "Your electricity token on screen and by SMS",
          "Save numbers, meters and smartcards for next time",
        ]}
        screen="airtime"
      />

      <ProductFeature
        eyebrow={eyebrow("Savings goals", savingsGoals)}
        title="Give every naira a job."
        body="Create a goal for school fees, rent or anything else, with a target and a date. Turn on auto-save and we'll move the money for you."
        points={[
          "Auto-save daily, weekly or monthly",
          "Add money or withdraw from a goal at any time",
          savingsInterestText,
        ]}
        screen="save"
      />

      <ProductFeature
        reverse
        eyebrow="Receipts and statements"
        title="Proof of payment when you need it."
        body="Share a receipt as an image straight from the app. It masks account numbers and never shows your balance. Need a statement? Pick the dates and we'll email you a PDF."
        points={["Every transaction searchable by name or reference", "Filter by money in, money out or failed"]}
        // The transfer receipt shows a payment to another bank, so it waits for the flag.
        screen={interbankTransfers ? "receipt" : "electricity-token"}
      />

      <ProductFeature
        eyebrow="Notifications"
        title="Know the moment money moves."
        body="Get notified when you're paid, when you pay, and when someone signs in to your account from a new phone."
        points={["Choose push, SMS or email for each type", "Security alerts by SMS are always on"]}
        screen="notifications"
      />

      <DownloadCta />
    </>
  );
}
