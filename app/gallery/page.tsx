import type { Metadata } from "next";
import Image from "next/image";

import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of past work from Jun's Maintenance Service.",
};

const galleryPhotos = services.flatMap((service) =>
  (service.photos ?? []).map((src) => ({ src, service: service.name }))
);

export default function GalleryPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="mb-4 font-heading text-4xl font-bold text-brand-charcoal">
          Gallery
        </h1>
        <p className="text-muted-foreground">
          A look at recent bricklaying, paving, tiling, and general
          maintenance work completed across Perth.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {galleryPhotos.map((photo) => (
          <div
            key={photo.src}
            className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted"
          >
            <Image
              src={photo.src}
              alt={`${photo.service} work completed by Jun's Maintenance Service`}
              fill
              className="object-cover"
              sizes="(min-width: 640px) 33vw, 50vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
