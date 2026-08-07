import type { Metadata } from "next";

import { QuoteForm } from "@/components/site/quote-form";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a quote from ${siteConfig.name}.`,
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.suburb}, ${siteConfig.address.state} ${siteConfig.address.postcode}`
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="mb-4 font-heading text-4xl font-bold text-brand-charcoal">
        Get a Free Quote
      </h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">
        Tell us about the job and we&apos;ll get back to you with a free,
        no-obligation quote — servicing homes and businesses within 30km of
        Caversham.
      </p>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <QuoteForm />
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <h2 className="mb-2 font-heading text-xl font-semibold">
              Contact Details
            </h2>
            <p className="text-sm text-muted-foreground">
              <a href={siteConfig.phoneHref} className="hover:text-brand-orange">
                {siteConfig.phone}
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-brand-orange underline-offset-2 hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              {siteConfig.address.suburb}, {siteConfig.address.state}{" "}
              {siteConfig.address.postcode}
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-heading text-xl font-semibold">
              Service Area
            </h2>
            <p className="text-sm text-muted-foreground">
              Within 30km of Caversham, WA.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-heading text-xl font-semibold">
              Map
            </h2>
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-muted">
              <iframe
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                title={`Map showing ${siteConfig.address.street}, ${siteConfig.address.suburb}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
