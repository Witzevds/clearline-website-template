import React from "react";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderMinimalProps {
  logoText?: string;
  logoImageUrl?: string;
  navLinks: NavLink[];
}

/**
 * HeaderMinimal — simple left-aligned logo, right-aligned nav.
 * No CTA, no clutter. Best for editorial/personal sites.
 */
export function HeaderMinimal({
  logoText,
  logoImageUrl,
  navLinks,
}: HeaderMinimalProps) {
  return (
    <header className="w-full border-b border-brand-border bg-brand-bg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          {logoImageUrl ? (
            <img src={logoImageUrl} alt={logoText || "Logo"} className="h-8 w-auto" />
          ) : (
            <span className="font-heading text-xl font-semibold text-brand-primary">
              {logoText}
            </span>
          )}
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
