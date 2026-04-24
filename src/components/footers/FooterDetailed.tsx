import React from "react";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: "twitter" | "instagram" | "linkedin" | "facebook" | "youtube";
  url: string;
}

export interface FooterDetailedProps {
  companyName: string;
  tagline?: string;
  logoImageUrl?: string;
  columns: FooterColumn[]; // 2-4 columns ideal
  socialLinks?: SocialLink[];
  copyrightOwner?: string;
  year?: number;
}

const socialIcons: Record<SocialLink["platform"], string> = {
  twitter: "𝕏",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  youtube: "YouTube",
};

/**
 * FooterDetailed — multi-column footer with link groups, socials, copyright.
 * Best for: sites with a sitemap, legal pages, multiple sections.
 */
export function FooterDetailed({
  companyName,
  tagline,
  logoImageUrl,
  columns,
  socialLinks = [],
  copyrightOwner,
  year = new Date().getFullYear(),
}: FooterDetailedProps) {
  return (
    <footer className="w-full border-t border-brand-border bg-brand-surface pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 mb-12">
          {/* Brand block */}
          <div className="lg:col-span-2">
            {logoImageUrl ? (
              <img src={logoImageUrl} alt={companyName} className="h-8 w-auto mb-4" />
            ) : (
              <p className="font-heading text-xl font-bold text-brand-primary mb-2">
                {companyName}
              </p>
            )}
            {tagline && (
              <p className="text-brand-secondary max-w-sm leading-relaxed">
                {tagline}
              </p>
            )}

            {socialLinks.length > 0 && (
              <div className="mt-6 flex items-center gap-4">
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
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-muted">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-brand-secondary hover:text-brand-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-border pt-6 text-center">
          <p className="text-xs text-brand-muted">
            © {year} {copyrightOwner || companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
