import type { Metadata } from "next";
import Link from "next/link";
import { HandCoins, Hammer, MapPin, ShieldCheck } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CTASection } from "@/components/site/cta-section";
import { Hero } from "@/components/site/hero";
import { ServiceGrid } from "@/components/site/service-grid";
import { TestimonialsCarousel } from "@/components/site/testimonials-carousel";
import { services } from "@/content/services";
import { getAccent } from "@/lib/accent-colors";
import { siteConfig } from "@/lib/constants";

const featuredServices = services.slice(0, 6);

const valueProps = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description: "Fully licensed and insured for every job, big or small.",
  },
  {
    icon: HandCoins,
    title: "Free, No-Obligation Quotes",
    description: "A clear, upfront quote before any work begins.",
  },
  {
    icon: MapPin,
    title: "Local & Reliable",
    description: `Based in ${siteConfig.address.suburb}, servicing the surrounding area.`,
  },
  {
    icon: Hammer,
    title: "13 Trade Services",
    description: "One trusted team from bricklaying to handyman work.",
  },
];

export const metadata: Metadata = {
  description:
    "Bricklaying, concreting, paving, tiling, rendering, landscaping, and handyman services based in Caversham, WA. Free, no-obligation quotes.",
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero
        image="/images/hero-home.webp"
        heading={siteConfig.name}
        subheading="Perth's trusted tradesman for bricklaying, concreting, paving, tiling, rendering, and general home maintenance. With 17+ years of hands-on experience, we deliver quality workmanship you can rely on — done right the first time."
        primaryCta={{ label: "Get a Free Quote", href: "/contact" }}
        secondaryCta={{ label: "View Services", href: "/services" }}
      />

      {/* Featured services — white */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-3xl font-bold">Our Services</h2>
          <Link
            href="/services"
            className="text-sm font-medium text-brand-orange hover:underline"
          >
            View All Services &rarr;
          </Link>
        </div>
        <ServiceGrid services={featuredServices} />
      </section>

      {/* Why choose us — light grey */}
      <section className="border-t bg-muted">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="mb-8 font-heading text-3xl font-bold">Why Choose Us</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {valueProps.map((prop, i) => {
              const accent = getAccent(i);
              const Icon = prop.icon;
              return (
                <Card
                  key={prop.title}
                  className={`group border-t-4 ${accent.border} ${accent.surface} shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <CardHeader>
                    <div
                      className={`mb-2 flex size-11 items-center justify-center rounded-full border-2 border-transparent ${accent.badge} transition-colors duration-200 ${accent.hoverBadge}`}
                    >
                      <Icon
                        className={`size-5 text-white transition-colors duration-200 ${accent.hoverText}`}
                      />
                    </div>
                    <CardTitle className="text-base">{prop.title}</CardTitle>
                    <CardDescription>{prop.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials — white */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 font-heading text-3xl font-bold">
          What Our Clients Say
        </h2>
        <TestimonialsCarousel />
      </section>

      {/* Service area — light grey */}
      <section className="border-t bg-muted">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="mb-4 font-heading text-3xl font-bold">
              Service Area
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              We service homes and businesses within 30km of Caversham —
              covering Perth&apos;s northeastern suburbs, so quality trade
              work is never far away.
            </p>
          </div>
          <div className="mx-auto flex size-32 shrink-0 items-center justify-center rounded-full bg-brand-orange shadow-lg md:mx-0">
            <MapPin className="size-14 text-white" />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
