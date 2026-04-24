import React from "react";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderCenteredProps {
  logoText?: string;
  logoImageUrl?: string;
  navLinksLeft: NavLink[];
  navLinksRight: NavLink[];
}

/**
 * HeaderCentered — symmetric layout with logo in the middle.
 * Best for luxury, fashion, editorial brands where balance matters.
 */
export function HeaderCentered({
  logoText,
  logoImageUrl,
  navLinksLeft,
  navLinksRight,
}: HeaderCenteredProps) {
  return (
    <header className="w-full border-b border-brand-border bg-brand-bg">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
        {/* Left nav */}
        <nav className="hidden md:flex items-center gap-8 justify-self-start">
          {navLinksLeft.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Centered logo */}
        <a href="/" className="flex items-center justify-center">
          {logoImageUrl ? (
            <img src={logoImageUrl} alt={logoText || "Logo"} className="h-10 w-auto" />
          ) : (
            <span className="font-heading text-2xl font-semibold tracking-wide text-brand-primary">
              {logoText}
            </span>
          )}
        </a>

        {/* Right nav */}
        <nav className="hidden md:flex items-center gap-8 justify-self-end">
          {navLinksRight.map((link) => (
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
