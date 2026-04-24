import React from "react";
import { Button } from "../shared/Button";

export interface HeroCenteredProps {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  imageUrl?: string; // optional product/screenshot below
  imageAlt?: string;
}

/**
 * HeroCentered — single-column centered text, optional image below.
 * Best for: simple announcements, early-stage startups, product launches.
 */
export function HeroCentered({
  eyebrow,
  headline,
  subheadline,
  primaryCtaText,
  primaryCtaHref,
  secondaryCtaText,
  secondaryCtaHref,
  imageUrl,
  imageAlt = "",
}: HeroCenteredProps) {
  return (
    <section className="w-full bg-brand-bg py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        {eyebrow && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="mx-auto max-w-4xl font-heading text-4xl font-bold leading-tight tracking-tight text-brand-primary sm:text-5xl lg:text-6xl">
          {headline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-secondary sm:text-xl">
          {subheadline}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href={primaryCtaHref} size="lg" variant="primary">
            {primaryCtaText}
          </Button>
          {secondaryCtaText && secondaryCtaHref && (
            <Button href={secondaryCtaHref} size="lg" variant="ghost">
              {secondaryCtaText}
            </Button>
          )}
        </div>

        {imageUrl && (
          <div className="mt-16">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="mx-auto w-full max-w-4xl rounded-[var(--radius-xl)] shadow-2xl ring-1 ring-brand-border"
            />
          </div>
        )}
      </div>
    </section>
  );
}
