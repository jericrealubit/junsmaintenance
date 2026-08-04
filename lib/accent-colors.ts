// Shared 4-color brand-accent rotation, used anywhere a repeating grid of
// cards wants deliberate variety (Why Choose Us, service cards, testimonial
// avatars) instead of one flat uniform color.
export type CardAccent = {
  surface: string;
  badge: string;
  border: string;
};

const CARD_SURFACES = ["bg-card", "bg-brand-concrete/20"] as const;

const ACCENT_HUES = [
  { badge: "bg-brand-navy", border: "border-t-brand-navy" },
  { badge: "bg-brand-orange", border: "border-t-brand-orange" },
  { badge: "bg-brand-brick", border: "border-t-brand-brick" },
  { badge: "bg-brand-green", border: "border-t-brand-green" },
] as const;

export function getAccent(index: number): CardAccent {
  return {
    surface: CARD_SURFACES[index % CARD_SURFACES.length],
    ...ACCENT_HUES[index % ACCENT_HUES.length],
  };
}
