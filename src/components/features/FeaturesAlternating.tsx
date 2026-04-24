import React from "react";

export interface AlternatingFeature {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
  bullets?: string[];
}

export interface FeaturesAlternatingProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  features: AlternatingFeature[]; // 2-4 rows work best
}

/**
 * FeaturesAlternating — zigzag layout: text+image alternates left/right per row.
 * Best for: detailed product tours, story-driven pages, service explanations.
 */
export function FeaturesAlternating({
  eyebrow,
  headline,
  subheadline,
  features,
}: FeaturesAlternatingProps) {
  return (
    <section className="w-full bg-brand-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="mx-auto max-w-3xl text-center mb-20">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-accent">
              {eyebrow}
            </p>
          )}
          <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl">
            {headline}
          </h2>
          {subheadline && (
            <p className="mt-4 text-lg text-brand-secondary">{subheadline}</p>
          )}
        </div>

        {/* Rows */}
        <div className="space-y-24 md:space-y-32">
          {features.map((f, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={i}
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
                  isEven ? "" : "lg:[&>*:first-child]:order-last"
                }`}
              >
                {/* Text */}
                <div className="space-y-4">
                  <h3 className="font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
                    {f.title}
                  </h3>
                  <p className="text-lg text-brand-secondary leading-relaxed">
                    {f.description}
                  </p>
                  {f.bullets && f.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {f.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span
                            className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-accent text-xs font-bold text-white"
                            aria-hidden="true"
                          >
                            ✓
                          </span>
                          <span className="text-brand-secondary">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Image */}
                <div className="relative">
                  <img
                    src={f.imageUrl}
                    alt={f.imageAlt || f.title}
                    className="w-full rounded-[var(--radius-xl)] object-cover shadow-xl"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
