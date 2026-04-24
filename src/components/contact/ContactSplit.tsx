import React from "react";
import { Button } from "../shared/Button";

export interface ContactSplitProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
  submitText?: string;
  submitHref?: string;
}

/**
 * ContactSplit — form on one side, contact info (phone/email/address) on the other.
 * Best for: physical businesses, agencies, practices that list contact info.
 */
export function ContactSplit({
  eyebrow,
  headline,
  subheadline,
  email,
  phone,
  address,
  hours,
  submitText = "Send message",
  submitHref,
}: ContactSplitProps) {
  return (
    <section id="contact" className="w-full bg-brand-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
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

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Info side */}
          <div className="space-y-8">
            {email && (
              <div>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-brand-muted">
                  Email
                </h3>
                <a
                  href={`mailto:${email}`}
                  className="text-xl font-medium text-brand-primary hover:text-brand-accent transition-colors"
                >
                  {email}
                </a>
              </div>
            )}
            {phone && (
              <div>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-brand-muted">
                  Phone
                </h3>
                <a
                  href={`tel:${phone}`}
                  className="text-xl font-medium text-brand-primary hover:text-brand-accent transition-colors"
                >
                  {phone}
                </a>
              </div>
            )}
            {address && (
              <div>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-brand-muted">
                  Visit us
                </h3>
                <p className="text-lg text-brand-primary whitespace-pre-line">
                  {address}
                </p>
              </div>
            )}
            {hours && (
              <div>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-brand-muted">
                  Hours
                </h3>
                <p className="text-lg text-brand-primary whitespace-pre-line">
                  {hours}
                </p>
              </div>
            )}
          </div>

          {/* Form side */}
          <form
            action={submitHref}
            method="POST"
            className="space-y-5 rounded-[var(--radius-lg)] bg-brand-surface p-8 border border-brand-border"
          >
            <div>
              <label htmlFor="c-name" className="mb-2 block text-sm font-medium text-brand-primary">
                Name
              </label>
              <input
                id="c-name"
                name="name"
                type="text"
                required
                className="w-full rounded-[var(--radius-md)] border border-brand-border bg-brand-bg px-4 py-3 text-brand-text focus:border-brand-accent focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-2 block text-sm font-medium text-brand-primary">
                Email
              </label>
              <input
                id="c-email"
                name="email"
                type="email"
                required
                className="w-full rounded-[var(--radius-md)] border border-brand-border bg-brand-bg px-4 py-3 text-brand-text focus:border-brand-accent focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="c-message" className="mb-2 block text-sm font-medium text-brand-primary">
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                required
                className="w-full rounded-[var(--radius-md)] border border-brand-border bg-brand-bg px-4 py-3 text-brand-text focus:border-brand-accent focus:outline-none resize-none"
              />
            </div>
            <div className="pt-2">
              <Button size="lg" fullWidth>
                {submitText}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
