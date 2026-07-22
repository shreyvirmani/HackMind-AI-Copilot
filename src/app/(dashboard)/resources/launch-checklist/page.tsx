import Link from "next/link";

const checklist = [
  {
    title: "1. Validate Your Idea",
    items: [
      "Define the problem clearly",
      "Identify your target users",
      "Research existing solutions",
      "Validate demand through feedback",
    ],
  },
  {
    title: "2. Build Your MVP",
    items: [
      "Create a minimum working version",
      "Focus on the core feature",
      "Test with real users",
      "Collect feedback and iterate",
    ],
  },
  {
    title: "3. Technical Readiness",
    items: [
      "Deploy your application",
      "Setup environment variables",
      "Test APIs and integrations",
      "Prepare documentation",
    ],
  },
  {
    title: "4. Demo Preparation",
    items: [
      "Create a clear product demo",
      "Explain problem → solution → impact",
      "Prepare backup screenshots/video",
      "Practice your presentation",
    ],
  },
  {
    title: "5. Submission Checklist",
    items: [
      "Finalize project description",
      "Add GitHub repository",
      "Add live demo link",
      "Review submission requirements",
    ],
  },
];

export default function LaunchChecklistPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <Link
            href="/resources"
            className="text-sm text-gray-400 hover:text-white transition"
          >
            ← Back to Resources
          </Link>

          <h1 className="mt-8 text-4xl md:text-5xl font-bold">
            Launch Checklist 🚀
          </h1>

          <p className="mt-4 text-gray-400 text-lg max-w-3xl">
            A complete checklist to take your project from an idea to a
            deployed and submission-ready product.
          </p>
        </div>


        {/* Checklist Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {checklist.map((section) => (
            <div
              key={section.title}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-6
                backdrop-blur
                hover:border-white/20
                transition
              "
            >
              <h2 className="text-xl font-semibold mb-4">
                {section.title}
              </h2>

              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <span className="mt-1 text-green-400">
                      ✓
                    </span>

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>


        {/* HackMind CTA */}
        <div
          className="
            mt-12
            rounded-2xl
            border
            border-white/10
            bg-gradient-to-r
            from-purple-500/10
            to-blue-500/10
            p-8
          "
        >
          <h2 className="text-2xl font-bold">
            Ready to build your project?
          </h2>

          <p className="mt-3 text-gray-400">
            Use HackMind AI Copilot to generate roadmaps, research,
            judging insights, and pitch preparation for your next idea.
          </p>

          <Link
            href="/dashboard"
            className="
              inline-block
              mt-6
              rounded-xl
              bg-white
              text-black
              px-6
              py-3
              font-semibold
              hover:bg-gray-200
              transition
            "
          >
            Start Building →
          </Link>
        </div>

      </div>
    </main>
  );
}