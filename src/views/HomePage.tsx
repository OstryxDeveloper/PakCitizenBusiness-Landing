import {
  FAQ,
  FeatureComparison,
  Features,
  FinalCTA,
  Hero,
  HowItWorks,
  IndustriesStrip,
  IndustryWorkspaces,
  Pricing,
  Security,
  TeamSeats,
} from "@/components";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <IndustriesStrip />
      <Features />
      <IndustryWorkspaces />
      <Security />
      <Pricing />
      <TeamSeats />
      <FeatureComparison />
      <HowItWorks />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
