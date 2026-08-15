import GenerationStatus from "@/components/generation/GenerationStatus";
import BackButton from "@/components/layout/BackButton";

export default function GenerationPage() {
  return (
    <main className="relative min-h-screen bg-[#07090f] flex items-center justify-center p-8">
      <div className="absolute left-6 top-6"><BackButton /></div>
      <GenerationStatus />
    </main>
  );
}
