import { services } from "@/content/services";
import { siteConfig } from "@/lib/constants";

// Street address is intentionally omitted (home-based sole trader) —
// locality/region/postcode only, matching what's already shown on the
// Footer/Contact pages. areaServed uses a plain-text radius rather than a
// GeoCircle with coordinates, for the same privacy reason.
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
    areaServed: "Within 30km of Caversham, WA",
    sameAs: [siteConfig.social.hipages, siteConfig.social.facebook],
    serviceType: services.map((service) => service.name),
  };
}
