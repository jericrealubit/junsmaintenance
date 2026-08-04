import { Badge } from "@/components/ui/badge";
import { CTASection } from "@/components/site/cta-section";
import { services, type ServiceCategory } from "@/content/services";
import { getAccent } from "@/lib/accent-colors";
import { serviceIcons } from "@/lib/service-icons";

export function ServiceCategoryPage({ service }: { service: ServiceCategory }) {
  const index = services.findIndex((s) => s.slug === service.slug);
  const accent = getAccent(index);
  const Icon = serviceIcons[service.slug];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      {Icon && (
        <div
          className={`mb-4 flex size-14 items-center justify-center rounded-full ${accent.badge}`}
        >
          <Icon className="size-6 text-white" />
        </div>
      )}
      <h1 className="mb-4 font-heading text-4xl font-bold text-brand-charcoal">
        {service.name}
      </h1>
      <p className="mb-8 max-w-2xl text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder
        description for {service.name} — written in PLAN.md Phase 3.
      </p>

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

      <div className="mb-10 flex aspect-video w-full items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">
        Photo placeholder
      </div>

      <CTASection
        variant="card"
        heading={`Get a Free Quote for ${service.name}`}
      />
    </div>
  );
}
