import React from "react";
import { Button } from "../shared/Button";

export interface HeroSplitProps {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  imageUrl: string;
  imageAlt?: string;
  reverse?: boolean;
}

/**
 * HeroSplit — text on one side, image on the other (40/60 or 60/40).
 * Best for: most B2B/SaaS landing pages. Proven converter.
 */
export function HeroSplit({
  eyebrow,
  headline,
  subheadline,
  primaryCtaText,
  primaryCtaHref,
  secondaryCtaText,
  secondaryCtaHref,
  imageUrl,
  imageAlt = "",
  reverse = false,
}: HeroSplitProps) {
  return (
    <section className="relative w-full bg-brand-bg py-16 md:py-24 lg:py-32">
      <div
        className={`mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 ${
          reverse ? "lg:[&>*:first-child]:order-last" : ""
        }`}
      >
        {/* Text */}
        <div className="space-y-6">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-accent">
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-brand-primary sm:text-5xl lg:text-6xl">
            {headline}
          </h1>
          <p className="max-w-xl text-lg text-brand-secondary leading-relaxed">
            {subheadline}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button href={primaryCtaHref} size="lg" variant="primary">
              {primaryCtaText}
            </Button>
            {secondaryCtaText && secondaryCtaHref && (
              <Button href={secondaryCtaHref} size="lg" variant="ghost">
                {secondaryCtaText}
              </Button>
            )}
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full rounded-[var(--radius-xl)] object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
