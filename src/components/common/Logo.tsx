import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  /** "sm" for compact contexts (navbar), "md" default, "lg" for
   * hero/landing sections. */
  size?: "sm" | "md" | "lg";
  /** Where the logo links to. Defaults to /dashboard (in-app) --
   * pass "/" for marketing/logged-out contexts. */
  href?: string;
  /** Hide the "HackMind AI" wordmark and tagline, showing just the
   * gradient mark -- useful for very tight spaces. */
  markOnly?: boolean;
}

const SIZES = {
  sm: { px: 32, text: "text-base", tagline: "hidden", font: "text-lg" },
  md: { px: 40, text: "text-xl", tagline: "block", font: "text-lg" },
  lg: { px: 64, text: "text-3xl", tagline: "block", font: "text-3xl" },
};

export default function Logo({
  size = "md",
  href = "/dashboard",
  markOnly = false,
}: LogoProps) {
  const s = SIZES[size];

  return (
    <Link href={href} className="group flex items-center gap-3">
      <div
        className="
          shrink-0 transition-transform
          group-hover:scale-105
        "
        style={{ width: s.px, height: s.px }}
      >
        <Image
          src="/logo-mark.png"
          alt="HackMind AI"
          width={s.px}
          height={s.px}
          priority
        />
      </div>

      {!markOnly && (
        <div className="flex flex-col">
          <h1 className={`${s.font} font-bold tracking-tight text-white`}>
            HackMind AI
          </h1>

          <span className={`${s.tagline} text-xs text-zinc-400`}>
            AI Hackathon Copilot
          </span>
        </div>
      )}
    </Link>
  );
}