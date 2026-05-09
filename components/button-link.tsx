import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "md" | "lg";
};

const variants = {
  primary:
    "bg-[linear-gradient(135deg,#0F766E,#0F3D36)] text-white shadow-glow ring-1 ring-white/25 hover:-translate-y-0.5 hover:shadow-[0_28px_80px_rgba(15,118,110,0.28)]",
  secondary:
    "border border-teal/15 bg-white/84 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:-translate-y-0.5 hover:border-teal/30 hover:bg-white",
  outline:
    "border border-white/35 bg-white/10 text-white ring-1 ring-white/10 backdrop-blur hover:-translate-y-0.5 hover:bg-white/18",
  ghost: "text-forest underline decoration-teal/30 underline-offset-4 hover:text-teal"
};

const sizes = {
  md: "min-h-11 px-5 py-3 text-sm",
  lg: "min-h-[52px] px-5 py-4 text-base sm:px-6"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonLinkProps) {
  const classes = `inline-flex max-w-full items-center justify-center rounded-full text-center font-extrabold leading-none transition duration-300 focus-visible:outline focus-visible:outline-4 focus-visible:outline-teal/25 ${variants[variant]} ${sizes[size]} ${className}`;

  if (href.startsWith("#") || href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
