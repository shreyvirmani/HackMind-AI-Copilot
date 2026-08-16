import Navbar from "@/components/landing/Navbar";
import Hero3D from "@/components/landing/Hero3D";
import ProblemSection from "@/components/landing/ProblemSection";
import WorkflowSection from "@/components/landing/WorkflowSection";
import AgentsSection from "@/components/landing/AgentsSection";
import TransformationSection from "@/components/landing/TransformationSection";
import ArchitectureSection from "@/components/landing/ArchitectureSection";
import JudgeSection from "@/components/landing/JudgeSection";
import PitchDeckSection from "@/components/landing/PitchDeckSection";
import PDFSection from "@/components/landing/PDFSection";
import Features from "@/components/landing/Features";
import DashboardPreview from "@/components/landing/DashboardPreview";
import PricingSection from "@/components/landing/PricingSection";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#07090f] text-white">
      <Navbar />

      <Hero3D />

      <ProblemSection />

      <WorkflowSection />

      <AgentsSection />

      <TransformationSection />

      <ArchitectureSection />

      <Features />

      <JudgeSection />

      <PitchDeckSection />

      <PDFSection />

      <DashboardPreview />

      <PricingSection />

      <FAQ />

      <FinalCTA />

      <Footer />
    </main>
  );
}
