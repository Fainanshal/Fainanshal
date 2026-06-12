import type { Metadata } from "next";
import ProfessionalVerification from "@/src/components/professionals/ProfessionalVerification";

export const metadata: Metadata = {
  title: "Professional Verification | Fainanshal",
  description:
    "Upload identity, tax, professional, education, work, and banking documents to verify your Fainanshal professional profile.",
};

export default function ProfessionalVerifyPage() {
  return <ProfessionalVerification />;
}
