import type { Metadata } from "next";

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
import { SITE_DESCRIPTION, SITE_OPEN_GRAPH, SITE_TITLE } from "@/lib/metadata";

/**
 * The title and description are the root layout's defaults; only the route-specific
 * fields are set here. `openGraph` repeats the shared fields because a segment that sets
 * it replaces its parent's copy rather than merging into it.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...SITE_OPEN_GRAPH,
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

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
