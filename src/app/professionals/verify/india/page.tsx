import type { Metadata } from "next";
import IndiaVerification from "@/src/components/professionals/IndiaVerification";

export const metadata: Metadata = {
  title: "India Professional Verification | Fainanshal",
  description:
    "Upload India-specific PAN, identity, ICAI membership, COP, education, and work experience documents for professional verification.",
};

export default function IndiaVerificationPage() {
  return <IndiaVerification />;
}
