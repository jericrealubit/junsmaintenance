import { services } from "@/content/services";
import { siteConfig } from "@/lib/constants";

// areaServed is intentionally omitted — the suburb/service-area list hasn't
// been confirmed by the business owner yet (see PLAN.md > Blocking Items).
// Street address is omitted too (home-based sole trader) — locality/region/
// postcode only, matching what's already shown on the Footer/Contact pages.
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    image: `${siteConfig.url}/images/logo.png`,
    url: siteConfig.url,
    telephone: siteConfig.phoneHref.replace("tel:", ""),
    email: siteConfig.email,
    taxID: siteConfig.abn,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.suburb,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postcode,
      addressCountry: "AU",
    },
    sameAs: [siteConfig.social.hipages, siteConfig.social.facebook],
    serviceType: services.map((service) => service.name),
  };
}
