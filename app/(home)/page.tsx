import BannerComponent from "@/components/Home/BannerComponent";
import ProblemSection from "@/components/Home/ProblemSection";
import HowItWorks from "@/components/Home/HowItWorks";
import Features from "@/components/Home/Features";
import ProductWalkthrough from "@/components/Home/ProductWalkthrough";
import TeamCollaboration from "@/components/Home/TeamCollaboration";
import RealTimeAwareness from "@/components/Home/RealTimeAwareness";
import ModernTeams from "@/components/Home/ModernTeams";
import SecurityTrust from "@/components/Home/SecurityTrust";
import Pricing from "@/components/Home/Pricing";
import FAQ from "@/components/Home/FAQ";
import BottomCTA from "@/components/Home/BottomCTA";

export default function HomePage() {
  return (
    <main>
      <BannerComponent />
      <ProblemSection />
      <HowItWorks />
      <Features />
      <ProductWalkthrough />
      <TeamCollaboration />
      <RealTimeAwareness />
      <ModernTeams />
      <SecurityTrust />
      <Pricing />
      <FAQ />
      <BottomCTA />
    </main>
  );
}
