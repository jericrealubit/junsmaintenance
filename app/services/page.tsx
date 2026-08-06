import type { Metadata } from "next";

import { ServiceGrid } from "@/components/site/service-grid";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Bricklaying, concreting, paving, tiling, rendering, landscaping, and handyman services.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="mb-4 font-heading text-4xl font-bold text-brand-charcoal">
          Our Services
        </h1>
        <p className="text-muted-foreground">
          One team, every trade you need for your home — from bricklaying and
          concreting to rendering, paving, and general handyman work. Browse
          our services below or get in touch for a free, no-obligation quote.
        </p>
      </div>
      <ServiceGrid services={services} />
    </div>
  );
}
