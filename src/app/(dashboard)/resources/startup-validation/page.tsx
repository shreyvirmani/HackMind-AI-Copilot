import {
  Lightbulb,
  Users,
  Target,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

export default function StartupValidationPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">

      <div>
        <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
          Startup Guide
        </span>

        <h1 className="mt-5 text-5xl font-bold text-white">
          Startup Validation
        </h1>

        <p className="mt-4 text-lg text-zinc-400">
          Before writing code, validate that people actually need your
          product.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <Users className="mb-4 text-cyan-400" size={34} />

          <h2 className="text-2xl font-semibold text-white">
            Find Your Users
          </h2>

          <ul className="mt-4 space-y-3 text-zinc-400">
            <li>• Identify one target audience</li>
            <li>• Interview 10–20 potential users</li>
            <li>• Understand their biggest frustrations</li>
            <li>• Validate willingness to pay</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <Target className="mb-4 text-blue-400" size={34} />

          <h2 className="text-2xl font-semibold text-white">
            Problem Validation
          </h2>

          <ul className="mt-4 space-y-3 text-zinc-400">
            <li>• Is the problem painful?</li>
            <li>• Is it frequent?</li>
            <li>• Are users already paying for solutions?</li>
            <li>• Can AI solve it significantly better?</li>
          </ul>
        </div>

      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

        <BarChart3 className="mb-5 text-purple-400" size={36} />

        <h2 className="text-3xl font-bold text-white">
          Validation Checklist
        </h2>

        <div className="mt-6 space-y-4">

          {[
            "Interview real users",
            "Validate the market size",
            "Study competitors",
            "Build a small MVP",
            "Collect user feedback",
            "Improve before scaling",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl bg-white/5 p-4"
            >
              <CheckCircle2 className="text-green-400" size={20} />
              <span className="text-zinc-300">{item}</span>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}