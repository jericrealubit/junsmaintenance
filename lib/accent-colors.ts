// Shared 4-color brand-accent rotation, used anywhere a repeating grid of
// cards wants deliberate variety (Why Choose Us, service cards, testimonial
// avatars) instead of one flat uniform color.
//
// hoverBadge*/hoverText* are pre-composed (not built via string concatenation
// at call sites) because Tailwind's JIT scanner only generates CSS for class
// names that appear literally in source — a runtime-built
// "group-hover:border-brand-navy" would never match anything.
export type CardAccent = {
  surface: string;
  badge: string;
  border: string;
  /** icon-badge invert on hover, for an unnamed `group` ancestor */
  hoverBadge: string;
  hoverText: string;
  /** same invert, for a `group/link` ancestor (e.g. a card wrapped in a Link) */
  hoverBadgeLink: string;
  hoverTextLink: string;
};

const CARD_SURFACES = ["bg-card", "bg-brand-concrete/20"] as const;

const ACCENT_HUES = [
  {
    badge: "bg-brand-navy",
    border: "border-t-brand-navy",
    hoverBadge: "group-hover:bg-white group-hover:border-brand-navy",
    hoverText: "group-hover:text-brand-navy",
    hoverBadgeLink: "group-hover/link:bg-white group-hover/link:border-brand-navy",
    hoverTextLink: "group-hover/link:text-brand-navy",
  },
  {
    badge: "bg-brand-orange",
    border: "border-t-brand-orange",
    hoverBadge: "group-hover:bg-white group-hover:border-brand-orange",
    hoverText: "group-hover:text-brand-orange",
    hoverBadgeLink: "group-hover/link:bg-white group-hover/link:border-brand-orange",
    hoverTextLink: "group-hover/link:text-brand-orange",
  },
  {
    badge: "bg-brand-brick",
    border: "border-t-brand-brick",
    hoverBadge: "group-hover:bg-white group-hover:border-brand-brick",
    hoverText: "group-hover:text-brand-brick",
    hoverBadgeLink: "group-hover/link:bg-white group-hover/link:border-brand-brick",
    hoverTextLink: "group-hover/link:text-brand-brick",
  },
  {
    badge: "bg-brand-green",
    border: "border-t-brand-green",
    hoverBadge: "group-hover:bg-white group-hover:border-brand-green",
    hoverText: "group-hover:text-brand-green",
    hoverBadgeLink: "group-hover/link:bg-white group-hover/link:border-brand-green",
    hoverTextLink: "group-hover/link:text-brand-green",
  },
] as const;

export function getAccent(index: number): CardAccent {
  return {
    surface: CARD_SURFACES[index % CARD_SURFACES.length],
    ...ACCENT_HUES[index % ACCENT_HUES.length],
  };
}
