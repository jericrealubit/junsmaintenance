// Shared 4-color brand-accent rotation, used anywhere a repeating grid of
// cards wants deliberate variety (Why Choose Us, service cards, testimonial
// avatars) instead of one flat uniform color.
export const accentStyles = [
  { badge: "bg-brand-navy", border: "border-t-brand-navy" },
  { badge: "bg-brand-orange", border: "border-t-brand-orange" },
  { badge: "bg-brand-brick", border: "border-t-brand-brick" },
  { badge: "bg-brand-green", border: "border-t-brand-green" },
];

export function getAccent(index: number) {
  return accentStyles[index % accentStyles.length];
}
