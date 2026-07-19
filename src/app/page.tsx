import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Agents from "@/components/landing/Agents";
import DashboardPreview from "@/components/landing/DashboardPreview";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#07090f] text-white">

      <Navbar />

      <Hero />

      <Features />

      <HowItWorks />

      <Agents />

      <DashboardPreview />

      <FAQ />

      <Footer />

    </main>
  );
}