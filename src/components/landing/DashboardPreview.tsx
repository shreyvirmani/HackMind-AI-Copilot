import {
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Sparkles,
  MessageSquare,
} from "lucide-react";

export default function DashboardPreview() {
  return (
    <section
      id="dashboard"
      className="bg-[#0b0f17] py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <div>

            <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Dashboard
            </p>

            <h2 className="mt-5 text-5xl font-black text-white">
              One Workspace.
              <br />
              Complete Project.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Manage every generated project from one beautiful workspace.
              Review AI scores, continue conversations, improve ideas and
              export investor-ready documents.
            </p>

            <div className="mt-10 space-y-5">

              {[
                "AI-generated roadmap",
                "Research reports",
                "Judge evaluation",
                "Pitch deck generation",
                "Project analytics",
                "AI chat assistant",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-4"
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

            <button
              className="
                mt-10
                flex
                items-center
                gap-2
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                px-7
                py-4
                font-semibold
                transition
                hover:scale-105
              "
            >

              Explore Dashboard

              <ArrowRight size={18} />

            </button>

          </div>

          {/* Right */}

          <div className="rounded-[34px] border border-white/10 bg-[#111827] p-7 shadow-2xl shadow-cyan-500/10">

            <div className="grid gap-5 sm:grid-cols-2">

              <Card
                icon={<BarChart3 size={24} />}
                title="Analytics"
                value="94%"
              />

              <Card
                icon={<Sparkles size={24} />}
                title="AI Score"
                value="Excellent"
              />

              <Card
                icon={<MessageSquare size={24} />}
                title="AI Chat"
                value="Active"
              />

              <Card
                icon={<CheckCircle2 size={24} />}
                title="Status"
                value="Completed"
              />

            </div>

            <div className="mt-7 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6">

              <p className="font-semibold text-cyan-300">
                Recent AI Activity
              </p>

              <div className="mt-5 space-y-4 text-sm text-zinc-400">

                <div>✔ Roadmap generated successfully</div>

                <div>✔ Research completed</div>

                <div>✔ Judge score: 94%</div>

                <div>✔ Pitch deck prepared</div>

                <div>✔ AI Chat ready</div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

function Card({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="text-cyan-400">
        {icon}
      </div>

      <p className="mt-4 text-sm text-zinc-500">
        {title}
      </p>

      <h3 className="mt-2 text-2xl font-bold text-white">
        {value}
      </h3>

    </div>
  );
}