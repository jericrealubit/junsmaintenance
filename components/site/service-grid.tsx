import { ServiceCard } from "@/components/site/service-card";
import type { ServiceCategory } from "@/content/services";

export function ServiceGrid({ services }: { services: ServiceCategory[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <ServiceCard key={service.slug} service={service} index={index} />
      ))}
    </div>
  );
}
