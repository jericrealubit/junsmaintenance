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

export function ServiceCard({
  service,
  index = 0,
}: {
  service: ServiceCategory;
  index?: number;
}) {
  const accent = getAccent(index);
  const Icon = serviceIcons[service.slug];

  return (
    <Link href={`/services/${service.slug}`} className="group/link block h-full">
      <Card
        className={`h-full border-t-4 ${accent.border} ${accent.surface} shadow-sm transition-all duration-200 group-hover/link:-translate-y-1 group-hover/link:shadow-lg`}
      >
        <CardHeader>
          {Icon && (
            <div
              className={`mb-1 flex size-11 items-center justify-center rounded-full border-2 border-transparent ${accent.badge} transition-colors duration-200 ${accent.hoverBadgeLink}`}
            >
              <Icon
                className={`size-5 text-white transition-colors duration-200 ${accent.hoverTextLink}`}
              />
            </div>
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
            <p className="text-sm text-muted-foreground">
              Placeholder description — written in PLAN.md Phase 3.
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
