import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { CTASection } from "@/components/site/cta-section";
import { Hero } from "@/components/site/hero";
import { services, type ServiceCategory } from "@/content/services";
import { getAccent } from "@/lib/accent-colors";
import { serviceIcons } from "@/lib/service-icons";
import { serviceImages } from "@/lib/service-images";

export function ServiceCategoryPage({ service }: { service: ServiceCategory }) {
  const index = services.findIndex((s) => s.slug === service.slug);
  const accent = getAccent(index);
  const Icon = serviceIcons[service.slug];

  return (
    <div className="flex flex-col">
      <Hero
        image={serviceImages[service.slug]?.hero}
        icon={Icon}
        accent={accent}
        heading={service.name}
        subheading={service.description}
        size="compact"
      />

      <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
        {service.subServices.length > 0 && (
          <div className="mb-10">
            <h2 className="mb-3 font-heading text-xl font-semibold">
              What&apos;s Included
            </h2>
            <div className="flex flex-wrap gap-2">
              {service.subServices.map((sub) => (
                <Badge key={sub} variant="secondary">
                  {sub}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Genuine job photos only — the hero above is stock. Rendered when
            present; no placeholder box, since an empty grey rectangle under a
            real banner reads worse than nothing at all. */}
        {service.photos && service.photos.length > 0 && (
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.photos.map((photo) => (
              <div
                key={photo}
                className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted"
              >
                <Image
                  src={photo}
                  alt={`${service.name} work completed by Jun's Maintenance Service`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
            ))}
          </div>
        )}

        <CTASection
          variant="card"
          heading={`Get a Free Quote for ${service.name}`}
        />
      </div>
    </div>
  );
}
