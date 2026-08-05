import Link from "next/link";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";

// Running-bond brick tile (mortar hairlines + one accent brick), tiled as a
// background-image so its drift can be animated via background-position —
// far more broadly supported than animating an SVG <pattern>'s own
// transform, which most browsers don't render since <pattern> is a paint
// server, not a rendered box. Colors are hardcoded (not CSS vars) because a
// data: URI is a standalone document with no access to the page's styles.
const BRICK_TILE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"><rect x="2" y="2" width="56" height="26" fill="#DC5810" fill-opacity="0.24"/><g stroke="#ffffff" stroke-opacity="0.16" stroke-width="1" fill="none"><path d="M0 0H120M0 30H120M0 60H120"/><path d="M0 0V30M60 0V30M120 0V30"/><path d="M30 30V60M90 30V60"/></g></svg>`;
const BRICK_TILE_URL = `url("data:image/svg+xml,${encodeURIComponent(BRICK_TILE_SVG)}")`;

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
      {/* PHOTO HOOK: swap this div for a next/image fill background once real
          work photos are supplied (CLAUDE.md > Open Questions). Keep the
          texture/glow/gradient layers below as an overlay on top of the photo
          for text legibility. */}
      <div aria-hidden className="absolute inset-0 bg-brand-charcoal" />
      {/* Running-bond brick motif — a nod to the core trade, kept subtle
          (hairline mortar lines + one accent brick per tile) so it reads as
          ambient texture rather than a literal photo. Drifts slowly upward
          via animate-brick-rise (see globals.css), like a wall continuously
          being laid; disabled for prefers-reduced-motion. */}
      <div
        aria-hidden
        className="absolute inset-0 animate-brick-rise motion-reduce:animate-none"
        style={{
          backgroundImage: BRICK_TILE_URL,
          backgroundSize: "120px 60px",
          backgroundRepeat: "repeat",
        }}
      />
      <div
        aria-hidden
        className="absolute -top-24 -right-24 size-[36rem] rounded-full bg-brand-orange/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/95 via-brand-charcoal/85 to-brand-charcoal/40"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-28 sm:px-6 sm:py-36 animate-in fade-in slide-in-from-bottom-4 duration-700">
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
                className="h-12 border-white/50 bg-white/10 px-8 text-base text-white backdrop-blur-sm hover:bg-white hover:text-brand-charcoal"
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
