import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollTellingSection } from "@/components/sections/ScrollTellingSection";
import { AppShowcaseSection } from "@/components/sections/AppShowcaseSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { TrustSafetySection } from "@/components/sections/TrustSafetySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingFinaleSection } from "@/components/sections/ClosingFinaleSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo-principal" className="relative">
        <HeroSection />
        <ScrollTellingSection />
        <AppShowcaseSection />
        <CommunitySection />
        <TrustSafetySection />
        <FaqSection />
        <ClosingFinaleSection />
      </main>
    </>
  );
}
