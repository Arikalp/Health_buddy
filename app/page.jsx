import BentoSection from "@/src/components/landing/BentoSection";
import HeroSection from "@/src/components/landing/HeroSection";
import LandingBackground from "@/src/components/landing/LandingBackground";
import LandingEffects from "@/src/components/landing/LandingEffects";
import LandingFooter from "@/src/components/landing/LandingFooter";
import LandingHeader from "@/src/components/landing/LandingHeader";
import LandingStyles from "@/src/components/landing/LandingStyles";
import StatsSection from "@/src/components/landing/StatsSection";

export default function Page() {
  return (
    <div className="bg-background text-on-surface font-body-md selection:bg-primary selection:text-on-primary overflow-x-hidden">
      <LandingStyles />
      <LandingEffects />
      <LandingBackground />
      <LandingHeader />

      <main className="pt-32 pb-24 px-[16px] md:px-[40px] max-w-[1200px] mx-auto">
        <HeroSection />
        <BentoSection />
        <StatsSection />
      </main>

      <LandingFooter />
    </div>
  );
}
