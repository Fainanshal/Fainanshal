import type { Metadata } from "next";
import ProfessionalRegistration from "@/src/components/professionals/ProfessionalRegistration";

export const metadata: Metadata = {
  title: "Join as Professional | Fainanshal",
  description:
    "Create your Fainanshal professional profile and join the verified finance, compliance, tax, accounting, and funding advisor network.",
};

export default function JoinProfessionalPage() {
  return <ProfessionalRegistration />;
}
