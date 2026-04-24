import React from "react";
import { Button } from "../shared/Button";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderWithCTAProps {
  logoText?: string;
  logoImageUrl?: string;
  navLinks: NavLink[];
  ctaText: string;
  ctaHref: string;
}

/**
 * HeaderWithCTA — logo left, nav middle/right, prominent CTA button.
 * Best for SaaS, product, service businesses that want conversions.
 */
export function HeaderWithCTA({
  logoText,
  logoImageUrl,
  navLinks,
  ctaText,
  ctaHref,
}: HeaderWithCTAProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          {logoImageUrl ? (
            <img src={logoImageUrl} alt={logoText || "Logo"} className="h-8 w-auto" />
          ) : (
            <span className="font-heading text-xl font-bold text-brand-primary">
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

        {/* CTA */}
        <Button href={ctaHref} size="sm" variant="primary">
          {ctaText}
        </Button>
      </div>
    </header>
  );
}
