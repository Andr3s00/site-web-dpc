import { cn } from "cn";
import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "light" | "outline" | "inverse" | "quiet";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  primary: "btn--primary",
  accent: "btn--accent",
  light: "btn--light",
  outline: "btn--outline",
  inverse: "btn--inverse",
  quiet: "btn--quiet",
};

const sizeClass: Record<Size, string> = {
  sm: "btn--sm",
  md: "btn--md",
  lg: "btn--lg",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external = false,
  disabled = false,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const classes = cn(
    "btn",
    variantClass[variant],
    sizeClass[size],
    disabled && "pointer-events-none opacity-45",
    className,
  );

  if (disabled) {
    return (
      <span aria-disabled="true" className={classes}>
        {children}
      </span>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
