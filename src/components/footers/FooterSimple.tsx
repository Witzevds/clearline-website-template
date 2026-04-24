import React from "react";

export interface SocialLink {
  platform: "twitter" | "instagram" | "linkedin" | "facebook" | "youtube";
  url: string;
}

export interface FooterSimpleProps {
  companyName: string;
  tagline?: string;
  socialLinks?: SocialLink[];
  copyrightOwner?: string; // defaults to companyName
  year?: number; // defaults to current year
}

const socialIcons: Record<SocialLink["platform"], string> = {
  twitter: "𝕏",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  youtube: "YouTube",
};

/**
 * FooterSimple — minimal one-line footer with company name + socials + copyright.
 * Best for: simple sites that don't need a sitemap.
 */
export function FooterSimple({
  companyName,
  tagline,
  socialLinks = [],
  copyrightOwner,
  year = new Date().getFullYear(),
}: FooterSimpleProps) {
  return (
    <footer className="w-full border-t border-brand-border bg-brand-bg py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        {/* Brand */}
        <div className="text-center md:text-left">
          <p className="font-heading font-semibold text-brand-primary">{companyName}</p>
          {tagline && (
            <p className="mt-1 text-sm text-brand-muted">{tagline}</p>
          )}
        </div>

        {/* Socials */}
        {socialLinks.length > 0 && (
          <div className="flex items-center gap-5">
            {socialLinks.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brand-muted hover:text-brand-primary transition-colors"
                aria-label={s.platform}
              >
                {socialIcons[s.platform]}
              </a>
            ))}
          </div>
        )}

        {/* Copyright */}
        <p className="text-xs text-brand-muted">
          © {year} {copyrightOwner || companyName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
