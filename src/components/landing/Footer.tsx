import Link from "next/link";

import Logo from "@/components/common/Logo";

const FOOTER_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#agents" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Projects", href: "/projects" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo size="md" href="/" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-500">
              Your AI Copilot for hackathon projects.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:flex sm:gap-10">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-400 transition hover:text-cyan-400"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/shreyvirmani"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 transition hover:text-cyan-400"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shrey-virmani-1a352a325/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 transition hover:text-cyan-400"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-zinc-600 sm:text-left">
          © 2026 HackMind AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
