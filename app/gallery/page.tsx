import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of past work from Jun's Maintenance Service.",
};

const placeholderCount = 9;

export default function GalleryPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="mb-4 font-heading text-4xl font-bold text-brand-charcoal">
          Gallery
        </h1>
        <p className="text-muted-foreground">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Real photos
          of completed work go here — see PLAN.md &gt; Blocking Items.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {Array.from({ length: placeholderCount }).map((_, i) => (
          <div
            key={i}
            className="flex aspect-square items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground"
          >
            Photo placeholder
          </div>
        ))}
      </div>
    </div>
  );
}
