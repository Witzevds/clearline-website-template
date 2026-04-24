import React from "react";
import { Button } from "../shared/Button";

export interface HeroFullImageProps {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  backgroundImageUrl: string;
  overlayOpacity?: number; // 0.0 – 1.0
  align?: "left" | "center";
}

/**
 * HeroFullImage — edge-to-edge background image with overlay + centered text.
 * Best for: hospitality, real estate, lifestyle, premium brands.
 */
export function HeroFullImage({
  eyebrow,
  headline,
  subheadline,
  primaryCtaText,
  primaryCtaHref,
  backgroundImageUrl,
  overlayOpacity = 0.5,
  align = "center",
}: HeroFullImageProps) {
  return (
    <section className="relative flex min-h-[600px] w-full items-center overflow-hidden md:min-h-[700px]">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImageUrl})` }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />

      {/* Content */}
      <div
        className={`relative mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 ${
          align === "center" ? "text-center" : "text-left"
        }`}
      >
        {eyebrow && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/90">
            {eyebrow}
          </p>
        )}
        <h1
          className={`font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl ${
            align === "center" ? "mx-auto max-w-4xl" : "max-w-3xl"
          }`}
        >
          {headline}
        </h1>
        <p
          className={`mt-6 text-lg text-white/80 sm:text-xl ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"
          }`}
        >
          {subheadline}
        </p>
        <div className={`mt-10 flex gap-4 ${align === "center" ? "justify-center" : ""}`}>
          <Button href={primaryCtaHref} size="lg" variant="primary">
            {primaryCtaText}
          </Button>
        </div>
      </div>
    </section>
  );
}
