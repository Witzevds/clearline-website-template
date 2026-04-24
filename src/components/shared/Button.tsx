import React from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

/**
 * Themed button — colors follow the active theme's CSS variables.
 */
export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent/40";

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-[var(--radius-md)]",
    md: "px-6 py-3 text-base rounded-[var(--radius-md)]",
    lg: "px-8 py-4 text-lg rounded-[var(--radius-lg)]",
  };

  const variants = {
    primary:
      "bg-brand-accent text-white hover:opacity-90 shadow-sm hover:shadow-md",
    secondary:
      "bg-brand-primary text-white hover:opacity-90 shadow-sm hover:shadow-md",
    ghost:
      "bg-transparent text-brand-primary border border-brand-border hover:bg-brand-surface",
  };

  const cls = [
    base,
    sizes[size],
    variants[variant],
    fullWidth && "w-full",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
