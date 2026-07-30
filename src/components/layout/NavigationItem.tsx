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

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    // Pages that are implemented
    if (
      href === "/dashboard" ||
      href === "/projects" ||
      href === "/copilot" ||
      href === "/resources" ||
      href === "/settings"
    ) {
      return;
    }

    // Pages still under development
    e.preventDefault();

    toast.info(`${title} is coming soon 🚀`);
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`
        group
        flex items-center gap-3
        rounded-xl
        px-4 py-3
        text-sm font-medium
        transition-all duration-300

        ${
          active
            ? "border border-cyan-500/30 bg-gradient-to-r from-cyan-500/15 to-blue-500/10 text-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.15)]"
            : "text-zinc-400 hover:border hover:border-white/10 hover:bg-white/5 hover:text-white"
        }
      `}
    >
      <Icon
        size={20}
        className={`transition-all duration-300 ${
          active ? "text-cyan-400" : "text-zinc-500 group-hover:text-white"
        }`}
      />

      <span>{title}</span>
    </Link>
  );
}
