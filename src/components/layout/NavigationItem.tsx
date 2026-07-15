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


  return (
    <Link
      href={href}
      className={`
        flex items-center gap-3
        rounded-xl
        px-4 py-3
        text-sm font-medium
        transition-all duration-200

        ${
          active
            ? "bg-blue-500/15 text-blue-400 border border-blue-500/20"
            : "text-zinc-400 hover:bg-white/5 hover:text-white"
        }
      `}
    >

      <Icon
        size={20}
        className={
          active
            ? "text-blue-400"
            : "text-zinc-500"
        }
      />

      <span>
        {title}
      </span>

    </Link>
  );
}