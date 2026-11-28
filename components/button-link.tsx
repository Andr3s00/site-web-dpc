import { cva } from "class-variance-authority";
import { cn } from "cn";
import Link from "next/link";
import type { ReactNode } from "react";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-sm text-sm font-semibold transition-colors duration-200 focus-visible:outline-offset-4",
  {
    variants: {
      variant: {
        primary: "bg-turquoise text-night hover:bg-turquoise/85",
        outline:
          "border border-night/25 text-night hover:border-night hover:bg-night/5",
        inverse:
          "border border-line-light text-bone hover:border-turquoise hover:text-turquoise",
        quiet:
          "text-night underline decoration-turquoise/60 underline-offset-4 hover:decoration-turquoise",
      },
      size: {
        sm: "min-h-9 px-4 text-xs",
        md: "min-h-11 px-5",
        lg: "min-h-12 px-6",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export function ButtonLink({
  href,
  children,
  variant,
  size,
  className,
  external = false,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "inverse" | "quiet";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const classes = cn(buttonStyles({ variant, size }), className);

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
