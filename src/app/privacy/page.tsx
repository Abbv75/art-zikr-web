import type { Metadata } from "next";
import { PrivacyContent } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Art Zikr",
  description:
    "Politique de confidentialité officielle de l'application Art Zikr (com.prayerwatch.app) conforme aux exigences Apple App Store et Google Play Store.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
