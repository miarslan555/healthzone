import Features from "@/components/features-12";
import FooterSection from "@/components/footer";
import HeroSection from "@/components/hero-section";
import IntegrationsSection from "@/components/integrations-7";
import Pricing from "@/components/pricing";
import StatsSection from "@/components/stats";
import TeamSection from "@/components/team";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Features />
      <IntegrationsSection />
      <StatsSection />
      <TeamSection />
      <Pricing />
      <FooterSection />
    </div>
  );
}
