import type { Metadata } from "next";

import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — our story, credentials, and service area.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 font-heading text-4xl font-bold text-brand-charcoal">
        About {siteConfig.name}
      </h1>

      <section className="mb-10">
        <h2 className="mb-3 font-heading text-xl font-semibold">Our Story</h2>
        <p className="text-muted-foreground">
          Founded and run by {siteConfig.owner}, {siteConfig.shortName} brings{" "}
          {siteConfig.yearsExperience}+ years of hands-on trade experience to
          every job. Lorem ipsum dolor sit amet — remaining founder/story copy
          pending, written in PLAN.md Phase 3.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 font-heading text-xl font-semibold">
          Credentials &amp; Licensing
        </h2>
        <p className="text-muted-foreground">
          ABN: {siteConfig.abn}. {siteConfig.yearsExperience}+ years of
          experience in the trade. Specific trade license numbers still
          pending confirmation from the business owner (see PLAN.md &gt;
          Blocking Items).
        </p>
      </section>

      <section>
        <h2 className="mb-3 font-heading text-xl font-semibold">
          Service Area
        </h2>
        <p className="text-muted-foreground">
          We service homes and businesses within 30km of Caversham —
          covering Perth&apos;s northeastern suburbs, so quality trade work
          is never far away.
        </p>
      </section>
    </div>
  );
}
