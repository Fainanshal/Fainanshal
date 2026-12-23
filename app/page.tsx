import BusinessSupport from "@/src/components/homepage/BusinessSupport";
import AnnouncementBar from "@/src/components/homepage/AnnouncementBar";
import Countries from "@/src/components/homepage/Countries";
import CTA from "@/src/components/homepage/CTA";
import DashboardPreview from "@/src/components/homepage/DashboardPreview";
import FounderJourney from "@/src/components/homepage/FounderJourney";
import Hero from "@/src/components/homepage/Hero";
import HowItWorks from "@/src/components/homepage/HowItWorks";
import ProfessionalNetwork from "@/src/components/homepage/ProfessionalNetwork";
import Resources from "@/src/components/homepage/Resources";
import StartupFunding from "@/src/components/homepage/StartupFunding";
import WhoWeHelp from "@/src/components/homepage/WhoWeHelp";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Hero />
      <WhoWeHelp />
      <HowItWorks />
      <FounderJourney />
      <BusinessSupport />
      <StartupFunding />
      <ProfessionalNetwork />
      <DashboardPreview />
      <Countries />
      <Resources />
      <CTA />
    </main>
  );
}
