import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CTASectionProps = {
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  variant?: "section" | "card";
  className?: string;
};

export function CTASection({
  heading = "Get a Free Quote Today",
  subheading = "Free, no-obligation quotes — servicing up to 30km from Caversham. Licensed, insured, and ready when you are.",
  ctaLabel = "Get a Free Quote",
  ctaHref = "/contact",
  variant = "section",
  className,
}: CTASectionProps) {
  const content = (
    <>
      <h2 className="font-heading text-3xl font-bold">{heading}</h2>
      <p className="max-w-xl text-white/70">{subheading}</p>
      <Button
        size="lg"
        asChild
        className="h-12 bg-brand-orange px-8 text-base text-white shadow-lg transition-shadow hover:bg-brand-orange/90 hover:shadow-xl"
      >
        <Link href={ctaHref}>{ctaLabel}</Link>
      </Button>
    </>
  );

  if (variant === "card") {
    return (
      <div
        className={cn(
          "flex flex-col items-start gap-4 rounded-xl bg-brand-charcoal px-6 py-8 text-white",
          className
        )}
      >
        {content}
      </div>
    );
  }

  return (
    <section className={cn("bg-brand-charcoal text-white", className)}>
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-4 py-16 sm:px-6">
        {content}
      </div>
    </section>
  );
}
