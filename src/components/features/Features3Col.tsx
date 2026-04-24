import React from "react";

export interface Feature {
  title: string;
  description: string;
  icon?: string; // emoji or image URL — simple & universal
}

export interface Features3ColProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  features: Feature[]; // 3 or 6 work best
}

/**
 * Features3Col — 3-column grid of features with icon + title + description.
 * Best for: services overview, product features, value props.
 */
export function Features3Col({
  eyebrow,
  headline,
  subheadline,
  features,
}: Features3ColProps) {
  return (
    <section className="w-full bg-brand-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="mx-auto max-w-3xl text-center mb-16">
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

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={i}
              className="rounded-[var(--radius-lg)] bg-brand-bg p-8 border border-brand-border hover:shadow-lg transition-shadow"
            >
              {f.icon && (
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-brand-accent/10 text-2xl">
                  {f.icon.startsWith("http") ? (
                    <img src={f.icon} alt="" className="h-6 w-6" />
                  ) : (
                    <span>{f.icon}</span>
                  )}
                </div>
              )}
              <h3 className="font-heading text-xl font-semibold text-brand-primary mb-2">
                {f.title}
              </h3>
              <p className="text-brand-secondary leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
