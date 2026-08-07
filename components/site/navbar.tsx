"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Images, Mail, Phone, Wrench } from "lucide-react";

import { MobileNav, type MobileNavLink } from "@/components/site/mobile-nav";
import { NavLink } from "@/components/site/nav-link";
import { ServicesMegaMenu } from "@/components/site/services-mega-menu";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/hooks/use-scrolled";

const navLinks: MobileNavLink[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/services", label: "Services", icon: Wrench },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/contact", label: "Contact", icon: Mail },
];

/** Routes that open with a dark full-bleed <Hero>, which the header floats over. */
function isOverHero(pathname: string) {
  return pathname === "/" || /^\/services\/.+/.test(pathname);
}

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled();

  const overHero = isOverHero(pathname);
  const transparent = overHero && !scrolled;

  return (
      <header
        data-transparent={transparent ? "" : undefined}
        className={cn(
          "group/header sticky top-0 z-40 transition-colors duration-300 motion-reduce:transition-none",
          // Give back the 16 (64px) of layout height the sticky header claims,
          // so the hero photo starts at y=0 and runs under the bar. Tied to the
          // route, not to `transparent` — toggling it on scroll would jump the
          // whole page. Hero pads its content down to clear the bar.
          overHero && "-mb-16",
          transparent
            ? "bg-transparent"
            : "border-b bg-background/95 shadow-sm backdrop-blur supports-backdrop-filter:bg-background/80"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={158}
              height={96}
              className="h-10 w-auto"
              priority
            />
            <span
              className={cn(
                "hidden font-heading text-base font-semibold transition-colors duration-300 motion-reduce:transition-none sm:inline",
                "text-brand-navy group-data-transparent/header:text-white"
              )}
            >
              {siteConfig.shortName}
            </span>
          </Link>

          <nav
            aria-label="Main"
            className="mx-auto hidden items-center gap-1 lg:flex"
          >
            <NavLink href="/">Home</NavLink>
            <ServicesMegaMenu />
            <NavLink href="/gallery">Gallery</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            {/* Hidden on phones — MobileActionBar carries the call there. */}
            <Button
              asChild
              className="hidden h-11 shrink-0 gap-2 rounded-full bg-brand-orange text-white hover:bg-brand-orange/90 sm:inline-flex"
            >
              <a href={siteConfig.phoneHref}>
                <Phone className="size-4" />
                <span>{siteConfig.phone}</span>
              </a>
            </Button>

            <MobileNav links={navLinks} />
          </div>
        </div>
      </header>
  );
}
