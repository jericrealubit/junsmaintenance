import Link from "next/link";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";

type HeroCta = {
  label: string;
  href: string;
};

type HeroProps = {
  heading: string;
  subheading?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
};

export function Hero({ heading, subheading, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Brick-course texture stands in for a real work photo until real
          photography lands (Step 4) — built entirely from brand tokens
          (navy + brick), not a stock image, so there's no external
          dependency or licensing question in the meantime. */}
      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero-brick"
            width="80"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <rect width="80" height="40" fill="var(--brand-navy)" />
            <rect x="2" y="2" width="36" height="16" fill="var(--brand-brick)" fillOpacity="0.85" />
            <rect x="42" y="2" width="36" height="16" fill="var(--brand-brick)" fillOpacity="0.85" />
            <rect x="-18" y="22" width="36" height="16" fill="var(--brand-brick)" fillOpacity="0.85" />
            <rect x="22" y="22" width="36" height="16" fill="var(--brand-brick)" fillOpacity="0.85" />
            <rect x="62" y="22" width="36" height="16" fill="var(--brand-brick)" fillOpacity="0.85" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-brick)" />
      </svg>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/50"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-28 sm:px-6 sm:py-36">
        <h1 className="max-w-2xl font-heading text-5xl font-bold tracking-tight text-white sm:text-6xl">
          {heading}
        </h1>
        {subheading && (
          <p className="max-w-xl text-lg text-white/85">{subheading}</p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col gap-3 sm:flex-row">
            {primaryCta && (
              <Button
                size="lg"
                asChild
                className="h-12 bg-brand-orange px-8 text-base text-white shadow-lg transition-shadow hover:bg-brand-orange/90 hover:shadow-xl"
              >
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            )}
            {secondaryCta && (
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-12 border-white/50 bg-white/10 px-8 text-base text-white backdrop-blur-sm hover:bg-white hover:text-brand-navy"
              >
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        )}
        <Link
          href={siteConfig.social.hipages}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current text-brand-orange" />
            ))}
          </span>
          <span className="text-sm font-medium text-white/90">5.0 (39 hipages reviews)</span>
        </Link>
      </div>
    </section>
  );
}
