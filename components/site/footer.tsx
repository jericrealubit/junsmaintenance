import Image from "next/image";
import Link from "next/link";

import { services } from "@/content/services";
import { siteConfig } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-brand-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="flex flex-col gap-3 md:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt={siteConfig.name}
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <span className="font-heading text-base font-semibold">
              {siteConfig.shortName}
            </span>
          </Link>
          <p className="text-sm text-white/70">{siteConfig.description}</p>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-white/50 uppercase">
            Services
          </p>
          <ul className="flex flex-col gap-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-white/80 hover:text-brand-orange"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-white/50 uppercase">
            Contact
          </p>
          <ul className="flex flex-col gap-2 text-sm text-white/80">
            <li>
              <a href={siteConfig.phoneHref} className="hover:text-brand-orange">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-orange">
                {siteConfig.email}
              </a>
            </li>
            <li className="text-white/60">
              {siteConfig.address.suburb}, {siteConfig.address.state}{" "}
              {siteConfig.address.postcode}
            </li>
            <li className="text-white/60">Service area: TBC</li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-white/50 uppercase">
            Find Us
          </p>
          <ul className="flex flex-col gap-2 text-sm text-white/80">
            <li>
              <a
                href={siteConfig.social.hipages}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-orange"
              >
                hipages
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-orange"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>ABN: {siteConfig.abn}</p>
        </div>
      </div>
    </footer>
  );
}
