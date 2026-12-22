import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { ProductFeature } from "@/components/sections/ProductFeature";
import { SafetyTips } from "@/components/sections/SafetyTips";
import { OfficialChannels } from "@/components/sections/OfficialChannels";
import { RegulatoryNotice } from "@/components/sections/RegulatoryNotice";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { ScreenImage } from "@/components/ui/ScreenImage";

export const metadata = createMetadata({
  title: "Security",
  description:
    "How NIMCOS protects your account: passcode and Face ID, a PIN for every payment, trusted devices, instant freeze and SMS alerts.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Built so your money stays yours."
        description="Every account is matched to its owner's face. Every payment needs your PIN. Every new phone has to prove itself first."
        visual={
          <PhoneFrame className="mx-auto w-[min(64vw,16.875rem)] -rotate-[3deg]">
            <ScreenImage screen="security" sizes="(min-width: 1600px) 16.875vw, (min-width: 1024px) 270px, 64vw" eager />
          </PhoneFrame>
        }
      />

      <ProductFeature
        eyebrow="Getting in"
        title="Only you can open your account."
        body="A face check when you sign up makes sure the account belongs to the person on the ID. After that, your 6-digit passcode or Face ID opens the app."
        points={[
          "We sign you out after a period of inactivity",
          "Hide your balance until you tap to see it",
          "NIMCOS won't run on rooted or jailbroken phones",
        ]}
        screen="face-check"
      />

      <ProductFeature
        reverse
        eyebrow="Your devices"
        title="See every phone that can open your account."
        body="If we don't recognise a phone, it has to be verified before it can be used. You can remove any device, or sign out everywhere at once."
        points={[
          "Alerts when someone signs in on a new phone",
          "Remove a device in two taps",
          "Freeze your account immediately if your phone is lost",
        ]}
        screen="devices"
      />

      <ProductFeature
        eyebrow="Moving money"
        title="Nothing leaves without your say-so."
        body="Every transfer and bill payment needs your 4-digit transaction PIN, and we show you the name on the receiving account before you confirm."
        points={[
          "Set your own daily sending limit",
          "SMS security alerts that can't be switched off",
          "Report a problem with any transaction from its details",
        ]}
        screen="limits"
      />

      <SafetyTips />
      <RegulatoryNotice />
      <OfficialChannels />
    </>
  );
}
