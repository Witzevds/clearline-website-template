import React from "react";
import { Button } from "../shared/Button";

export interface ContactFormProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  submitText?: string;
  submitHref?: string; // e.g. "mailto:hello@company.com" or Formspree URL
}

/**
 * ContactForm — simple vertical form: Name, Email, Message.
 * Submits via plain HTML to submitHref (mailto or form endpoint).
 * Best for: simple inquiry forms on service/business sites.
 */
export function ContactForm({
  eyebrow,
  headline,
  subheadline,
  submitText = "Send message",
  submitHref,
}: ContactFormProps) {
  return (
    <section id="contact" className="w-full bg-brand-surface py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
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

        <form
          action={submitHref}
          method="POST"
          className="space-y-5 rounded-[var(--radius-lg)] bg-brand-bg p-8 border border-brand-border shadow-sm"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-brand-primary"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-[var(--radius-md)] border border-brand-border bg-brand-bg px-4 py-3 text-brand-text focus:border-brand-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-brand-primary"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-[var(--radius-md)] border border-brand-border bg-brand-bg px-4 py-3 text-brand-text focus:border-brand-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-brand-primary"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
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
    </section>
  );
}
