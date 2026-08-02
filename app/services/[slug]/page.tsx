import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceCategoryPage } from "@/components/site/service-category-page";
import { services } from "@/content/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.name,
    description: `Placeholder description for ${service.name} — written in PLAN.md Phase 3.`,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceCategoryPage service={service} />;
}
