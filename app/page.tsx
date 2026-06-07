import AIAssistant from "@/components/AIAssistant";
import Community from "@/components/Community";
import GlobalExpansion from "@/components/GlobalExpansion";
import Hero from "@/components/Hero";
import LinkedInFeed from "@/components/LinkedInFeed";
import Pricing from "@/components/Pricing";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <GlobalExpansion />
      <AIAssistant />
      <Community />
      <LinkedInFeed />
      <Pricing />
    </main>
  );
}
