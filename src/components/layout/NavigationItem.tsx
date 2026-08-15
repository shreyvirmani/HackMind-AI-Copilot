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
const UNIMPLEMENTED_ROUTES = new Set<string>();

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

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
