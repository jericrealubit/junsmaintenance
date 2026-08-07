import Image from "next/image";
import Link from "next/link";
import { Star, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { CardAccent } from "@/lib/accent-colors";
import { BRICK_TILE_SIZE, BRICK_TILE_URL } from "@/lib/brick-pattern";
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
  /** Background photo. Without one the hero falls back to flat charcoal. */
  image?: string;
  /**
   * CSS object-position for `image`. Only worth setting when the source is
   * much taller than the hero band and the default centre crop misses the
   * subject — the service heroes are already near 16:9 and need nothing.
   */
  imagePosition?: string;
  /** Category icon badge, shown above the heading. Needs `accent` for color. */
  icon?: LucideIcon;
  accent?: CardAccent;
  /** "compact" trims the vertical padding for interior pages. */
  size?: "default" | "compact";
};

export function Hero({
  heading,
  subheading,
  primaryCta,
  secondaryCta,
  image,
  imagePosition,
  icon: Icon,
  accent,
  size = "default",
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* The photo (when supplied) sits at the bottom of the stack; the
          texture/glow/gradient layers below all paint on top of it so the
          white heading stays legible over any image. */}
      {image ? (
        <Image
          src={image}
          // Decorative: the heading names the service, so a description here
          // would only be announced twice. These are also stock photos, not
          // Jun's own jobs — worth not implying otherwise in alt text.
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          // Inline rather than a Tailwind class: the value comes in at runtime,
          // and the JIT scanner only emits CSS for literal class names.
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
      ) : (
        <div aria-hidden className="absolute inset-0 bg-brand-charcoal" />
      )}
      {/* Running-bond brick motif — a nod to the core trade, kept subtle
          (hairline mortar lines + one accent brick per tile) so it reads as
          ambient texture rather than a literal photo. Drifts slowly upward
          via animate-brick-rise (see globals.css), like a wall continuously
          being laid. Skipped over a photo, where it only adds noise — the
          photo is already the texture. */}
      {!image && (
        <div
          aria-hidden
          className="absolute inset-0 animate-brick-rise"
          style={{
            backgroundImage: BRICK_TILE_URL,
            backgroundSize: BRICK_TILE_SIZE,
            backgroundRepeat: "repeat",
          }}
        />
      )}
      <div
        aria-hidden
        className="absolute -top-24 -right-24 size-[36rem] rounded-full bg-brand-orange/20 blur-3xl"
      />
      {/* Lighter over a photo so the image still reads, but heavy enough on
          the left — where the copy sits — to keep white text legible. */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-r ${
          image
            ? "from-brand-charcoal/85 via-brand-charcoal/60 to-brand-charcoal/15"
            : "from-brand-charcoal/95 via-brand-charcoal/85 to-brand-charcoal/40"
        }`}
      />

      <div
        // Top padding runs heavier than the bottom: the navbar floats over this
        // section (it gives back its own height on hero routes — see
        // components/site/navbar.tsx) so the first 64px sit under the bar.
        className={`relative mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ${
          size === "compact" ? "pt-28 pb-20 sm:pt-32 sm:pb-24" : "pt-36 pb-28 sm:pt-44 sm:pb-36"
        }`}
      >
        {/* Badge and heading are one lockup rather than stacked rows. On a row
            of its own the badge reads as an orphan dot; its job is to echo the
            card the visitor just clicked, so it belongs beside the name. The
            hairline ring keeps it from dissolving into a dark photo. */}
        {/* items-start, not center: long names wrap to two lines on a phone,
            and a centred badge then sits in the gap between them. The badge is
            sized to the heading's line box so top-aligning lands it on the
            first line. */}
        <div className="flex items-start gap-4">
          {Icon && accent && (
            <span
              className={`flex size-12 shrink-0 items-center justify-center rounded-full shadow-lg ring-1 ring-white/25 sm:size-14 ${accent.badge}`}
            >
              <Icon className="size-6 text-white sm:size-7" />
            </span>
          )}
          <h1 className="max-w-2xl font-heading text-5xl font-bold tracking-tight text-white sm:text-6xl">
            {heading}
          </h1>
        </div>
        {subheading && (
          // Full white over a photo: /85 measured ~5:1 against the brightest
          // heroes (tiling, plastering), which passes AA but leaves little
          // margin for an older audience — see CLAUDE.md > Coding Standards.
          <p className={`max-w-xl text-lg ${image ? "text-white" : "text-white/85"}`}>
            {subheading}
          </p>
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
