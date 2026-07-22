import {
  Presentation,
  CheckCircle2,
  BarChart3,
  Users,
  DollarSign,
  Rocket,
} from "lucide-react";

const slides = [
  "Problem",
  "Solution",
  "Product Demo",
  "Market Opportunity",
  "Business Model",
  "Competition",
  "Go-To-Market Strategy",
  "Traction",
  "Financial Projections",
  "Team & Ask",
];

export default function PitchDeckGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10">

      <div>
        <span className="rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-400">
          Investor Guide
        </span>

        <h1 className="mt-5 text-5xl font-bold text-white">
          Pitch Deck Guide
        </h1>

        <p className="mt-4 max-w-3xl text-lg text-zinc-400">
          Learn how to create an investor-ready pitch deck that clearly
          communicates your startup vision and convinces judges or investors.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <Presentation className="mb-4 text-blue-400" size={34} />

          <h2 className="text-xl font-semibold text-white">
            Keep It Short
          </h2>

          <p className="mt-3 text-zinc-400 leading-7">
            10–12 slides are enough. Every slide should communicate one idea.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <Users className="mb-4 text-cyan-400" size={34} />

          <h2 className="text-xl font-semibold text-white">
            Tell a Story
          </h2>

          <p className="mt-3 text-zinc-400 leading-7">
            Investors remember stories, not bullet points. Build a narrative.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <BarChart3 className="mb-4 text-purple-400" size={34} />

          <h2 className="text-xl font-semibold text-white">
            Show Numbers
          </h2>

          <p className="mt-3 text-zinc-400 leading-7">
            Use metrics, market size and traction instead of assumptions.
          </p>
        </div>

      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

        <h2 className="text-3xl font-bold text-white">
          Recommended Slide Order
        </h2>

        <div className="mt-8 grid gap-4">

          {slides.map((slide, index) => (
            <div
              key={slide}
              className="flex items-center gap-4 rounded-2xl bg-white/5 p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 font-bold text-white">
                {index + 1}
              </div>

              <span className="text-lg text-zinc-300">
                {slide}
              </span>
            </div>
          ))}

        </div>

      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <DollarSign className="mb-4 text-green-400" size={34} />

          <h2 className="text-2xl font-semibold text-white">
            Investors Love
          </h2>

          <ul className="mt-4 space-y-3 text-zinc-400">
            <li>• Large market opportunity</li>
            <li>• Strong team</li>
            <li>• Clear business model</li>
            <li>• Real customer pain</li>
            <li>• Scalable technology</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <Rocket className="mb-4 text-orange-400" size={34} />

          <h2 className="text-2xl font-semibold text-white">
            Final Checklist
          </h2>

          <div className="mt-4 space-y-3">

            {[
              "Simple design",
              "Readable fonts",
              "High-quality visuals",
              "Strong CTA",
              "Confident ending",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  className="text-green-400"
                  size={20}
                />

                <span className="text-zinc-300">
                  {item}
                </span>
              </div>
            ))}

          </div>
        </div>

      </div>

    </div>
  );
}