
// app/page.tsx
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { SocialProof } from "@/components/social-proof";
import { ProblemSection } from "@/components/problem-section";
import { HowItWorks } from "@/components/how-it-works";
import { ResultsSection } from "@/components/results-section";
import { PricingSection } from "@/components/pricing-section";
import { FAQSection } from "@/components/faq-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";
import { ExpertsProof } from "@/components/experts-proof";
import { NumberProof } from "@/components/number-proof";
import { CheckEmails } from "@/components/check-emails";
import { RealJobs } from "@/components/real-proof";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <ExpertsProof />
      <NumberProof />
      <RealJobs />

      <CheckEmails />
      <SocialProof />
      <ProblemSection />
      <HowItWorks />
      <ResultsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
