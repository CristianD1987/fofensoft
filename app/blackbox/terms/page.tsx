import type { Metadata } from "next";
import { BlackBoxLegalPage } from "../_components/legal-page";

export const metadata: Metadata = {
  title: "Black Box — Terms of Use",
  description: "Terms of use for Black Box, a mobile game by Fofensoft.",
  robots: { index: true, follow: true },
};

export default function BlackBoxTermsPage() {
  return (
    <BlackBoxLegalPage
      fileName="terms.md"
      related={{ href: "/blackbox/privacy", label: "Privacy Policy" }}
    />
  );
}
