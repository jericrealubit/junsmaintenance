import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ServiceCategory } from "@/content/services";
import { getAccent } from "@/lib/accent-colors";
import { serviceIcons } from "@/lib/service-icons";
import { serviceImages } from "@/lib/service-images";

export function ServiceCard({
  service,
  index = 0,
}: {
  service: ServiceCategory;
  index?: number;
}) {
  const accent = getAccent(index);
  const Icon = serviceIcons[service.slug];
  const image = serviceImages[service.slug]?.card;

  return (
    <Link href={`/services/${service.slug}`} className="group/link block h-full">
      <Card
        // pt-0 by hand: Card zeroes its own top padding via
        // `has-[>img:first-child]`, which only matches a *direct* child — and
        // the badge below needs the image wrapped in a positioning context.
        // Same reason the wrapper carries rounded-t-xl.
        className={`h-full border-t-4 pt-0 ${accent.border} ${accent.surface} shadow-sm transition-all duration-200 group-hover/link:-translate-y-1 group-hover/link:shadow-lg`}
      >
        {/* aspect-video pins every card to the same ratio regardless of the
            source's native aspect. overflow-hidden contains the hover scale —
            without it the photo grows past its own box and over the title. */}
        {image && (
          <div className="relative overflow-hidden rounded-t-xl">
            <Image
              src={image}
              alt=""
              width={800}
              height={450}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover/link:scale-105"
            />
            {/* Sibling of the image, not a child, so it holds still while the
                photo scales. left-4 matches --card-spacing, lining the badge
                up with the title beneath it. The white ring keeps it legible
                on a bright photo as well as a dark one, and echoes the outline
                around the badge in the logo mark. Decorative — CardTitle
                already names the service. */}
            {Icon && (
              <span
                aria-hidden
                className={`absolute bottom-4 left-4 flex size-10 items-center justify-center rounded-full border-2 border-transparent shadow-lg ring-2 ring-white ${accent.badge} transition-colors duration-200 ${accent.hoverBadgeLink}`}
              >
                <Icon
                  className={`size-5 text-white transition-colors duration-200 ${accent.hoverTextLink}`}
                />
              </span>
            )}
          </div>
        )}
        <CardHeader className={image ? undefined : "flex flex-row items-center gap-3"}>
          {/* Only when there's no photo to sit on — otherwise the icon would
              disappear entirely for a service missing its image. */}
          {!image && Icon && (
            <span
              aria-hidden
              className={`flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-transparent ${accent.badge} transition-colors duration-200 ${accent.hoverBadgeLink}`}
            >
              <Icon
                className={`size-4.5 text-white transition-colors duration-200 ${accent.hoverTextLink}`}
              />
            </span>
          )}
          <CardTitle>{service.name}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {service.subServices.length > 0 ? (
            <p className="text-sm text-muted-foreground">
              {service.subServices.slice(0, 3).join(", ")}
              {service.subServices.length > 3 ? ", and more" : ""}
            </p>
          ) : (
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {service.description}
            </p>
          )}
          <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-orange">
            View service <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
