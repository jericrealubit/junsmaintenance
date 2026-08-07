import Image from "next/image";
import Link from "next/link";
import { Flame } from "lucide-react";
import { services } from "@/content/services";
import { siteConfig } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-brand-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="flex flex-col gap-3 md:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            {/* The badge mark, not the full logo: at 40px the wordmark inside
                logo.png is illegible. Sized 66x40 to match the mark's ~1.65:1
                aspect — a square box would squash it. */}
            <Image
              src="/images/logo-mark.png"
              alt={siteConfig.name}
              width={66}
              height={40}
              className="h-10 w-auto"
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
              <a
                href={siteConfig.phoneHref}
                className="hover:text-brand-orange"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-brand-orange underline-offset-2 hover:underline"
              >
                {siteConfig.email}
              </a>
            </li>
            <li className="text-white/60">
              {siteConfig.address.suburb}, {siteConfig.address.state}{" "}
              {siteConfig.address.postcode}
            </li>
            <li className="text-white/60">Service area: 30km from Caversham</li>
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
        <div className="flex flex-row items-center justify-center pb-4">
          <div className="relative flex h-8 w-6 items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute size-1.5 rounded-full bg-white/50 blur-[1px] animate-smoke-1"
            />
            <span
              aria-hidden="true"
              className="absolute size-1.5 rounded-full bg-white/40 blur-[1px] animate-smoke-2"
            />
            <span
              aria-hidden="true"
              className="absolute size-1 rounded-full bg-white/30 blur-[1px] animate-smoke-3"
            />
            <Flame
              aria-hidden="true"
              className="relative z-10 size-3.5 animate-pulse text-gold"
            />
          </div>
          <p className="flex items-center gap-1 text-xs text-white/60">
            <span>Smoked & Coded by:</span>
            <a
              href="https://linkedin.com/in/jericrealubit"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-semibold text-gold transition-colors duration-300 hover:text-white"
            >
              jeric
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="size-3 transition-transform group-hover:scale-125"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
