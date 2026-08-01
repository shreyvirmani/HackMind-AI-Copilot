"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  Sparkles,
  FolderKanban,
  BrainCircuit,
  FileText,
  Users,
  Rocket,
  Settings,
  BookOpen,
} from "lucide-react";

import { toast } from "sonner";

const icons = {
  Home,
  Sparkles,
  FolderKanban,
  BrainCircuit,
  FileText,
  Users,
  Rocket,
  Settings,
  BookOpen,
};

// Routes that don't have a page built yet. Kept as a single list so
// there's one place to update (delete the entry here) once a route
// actually ships -- it'll automatically start rendering as a real
// Link again.
const UNIMPLEMENTED_ROUTES = new Set(["/ideas", "/team"]);

interface NavigationItemProps {
  title: string;
  href: string;
  icon: keyof typeof icons;
}

export default function NavigationItem({
  title,
  href,
  icon,
}: NavigationItemProps) {
  const pathname = usePathname();

  const Icon = icons[icon];

  const active = pathname === href;

  const isUnimplemented = UNIMPLEMENTED_ROUTES.has(href);

  const className = `
    group
    flex items-center gap-3
    rounded-xl
    px-4 py-3
    text-sm font-medium
    transition-all duration-300
    w-full text-left

    ${
      active
        ? "border border-cyan-500/30 bg-gradient-to-r from-cyan-500/15 to-blue-500/10 text-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.15)]"
        : "text-zinc-400 hover:border hover:border-white/10 hover:bg-white/5 hover:text-white"
    }
    ${isUnimplemented ? "opacity-60" : ""}
  `;

  const content = (
    <>
      <Icon
        size={20}
        className={`transition-all duration-300 ${
          active ? "text-cyan-400" : "text-zinc-500 group-hover:text-white"
        }`}
      />

      <span>{title}</span>
    </>
  );

  // Unimplemented routes render as a plain button, not a Link -- this
  // is what actually stops Next.js from prefetching/navigating to a
  // route with no page.tsx behind it (that prefetch attempt is what
  // was showing up as "Failed to fetch" in the console).
  if (isUnimplemented) {
    return (
      <button
        type="button"
        onClick={() => toast.info(`${title} is coming soon \ud83d\ude80`)}
        className={className}
      >
        {content}
      </button>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}