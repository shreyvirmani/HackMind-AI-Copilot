"use client";

const items = [
  {
    id: "overview",
    label: "Overview",
  },
  {
    id: "research",
    label: "Research",
  },
  {
    id: "architecture",
    label: "Architecture",
  },
  {
    id: "timeline",
    label: "Timeline",
  },
  {
    id: "judge",
    label: "Judge",
  },
  {
    id: "pitch",
    label: "Pitch Deck",
  },
];

export default function WorkspaceNav() {
  return (
    <nav
      className="
        sticky
        top-4
        z-50
        rounded-2xl
        border
        border-white/10
        bg-[#0d1117]/80
        backdrop-blur-xl
        p-3
      "
    >
      <div className="flex flex-wrap justify-center gap-3">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="
              rounded-xl
              px-4
              py-2
              text-sm
              text-zinc-400
              transition
              hover:bg-cyan-500/10
              hover:text-cyan-300
            "
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
