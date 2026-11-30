import type { Metadata } from "next";
import { BlackBoxLegalPage } from "../_components/legal-page";

export const metadata: Metadata = {
  title: "Black Box — Privacy Policy",
  description: "Privacy policy for Black Box, a mobile game by Fofensoft.",
  robots: { index: true, follow: true },
};

export default function BlackBoxPrivacyPage() {
  return (
    <BlackBoxLegalPage
      fileName="privacy.md"
      related={{ href: "/blackbox/terms", label: "Terms of Use" }}
    />
  );
}
