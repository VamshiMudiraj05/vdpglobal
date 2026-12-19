import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface PillButtonProps {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "outline-dark" | "outline-light";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function PillButton({
  href,
  children,
  variant = "dark",
  external = false,
  className = "",
  ariaLabel,
}: PillButtonProps) {
  const base =
    "group inline-flex items-center justify-between gap-3.5 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-300 ease-out whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants = {
    dark: "bg-black text-white border border-white/25 hover:border-white hover:bg-neutral-900 focus-visible:outline-black",
    light: "bg-white text-black border border-black/15 hover:border-black hover:bg-stone focus-visible:outline-white",
    "outline-dark":
      "bg-transparent text-black border border-black/30 hover:border-black hover:bg-black hover:text-white focus-visible:outline-black",
    "outline-light":
      "bg-transparent text-white border border-white/35 hover:border-white hover:bg-white hover:text-black focus-visible:outline-white",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </>
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
