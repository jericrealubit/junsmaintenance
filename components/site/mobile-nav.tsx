"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, type LucideIcon } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { services } from "@/content/services";
import { getAccent } from "@/lib/accent-colors";
import { siteConfig } from "@/lib/constants";
import { serviceIcons } from "@/lib/service-icons";
import { cn } from "@/lib/utils";

export type MobileNavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export function MobileNav({ links }: { links: MobileNavLink[] }) {
  const pathname = usePathname();
  const inServices = pathname.startsWith("/services");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // "page" only for the page you're literally on; "true" for an ancestor
  // section, so /services and /services/paving don't both announce as current.
  const ariaCurrent = (href: string) => {
    if (!isActive(href)) return undefined;
    return pathname === href ? ("page" as const) : ("true" as const);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          // 44px minimum tap target — CLAUDE.md > Coding Standards.
          className="size-11 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full gap-0 overflow-y-auto sm:max-w-sm">
        <SheetHeader className="flex-row items-center gap-2.5 border-b">
          <Image
            src="/images/logo-mark.png"
            alt=""
            width={158}
            height={96}
            className="h-9 w-auto"
          />
          {/* shortName, not name: the full one wraps to two lines beside the
              mark at 390px. Matches the navbar wordmark. */}
          <SheetTitle className="text-base">{siteConfig.shortName}</SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 p-3" aria-label="Main">
          {links.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);

            return (
              <SheetClose asChild key={href}>
                <Link
                  href={href}
                  aria-current={ariaCurrent(href)}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-lg border-l-3 px-3 text-base font-medium transition-colors",
                    active
                      ? "border-l-brand-orange bg-muted text-foreground"
                      : "border-l-transparent text-foreground/80 hover:bg-muted"
                  )}
                >
                  <Icon className="size-5 shrink-0 text-muted-foreground" />
                  {label}
                </Link>
              </SheetClose>
            );
          })}
        </nav>

        {/* The 13 categories used to sit here as a flat list under the four
            main links — a long undifferentiated scroll. Collapsed by default,
            and pre-opened when you're already somewhere under /services. */}
        <Accordion
          type="single"
          collapsible
          defaultValue={inServices ? "services" : undefined}
          className="px-3"
        >
          <AccordionItem value="services" className="border-b-0">
            <AccordionTrigger className="min-h-11 px-3 text-base hover:no-underline">
              All services
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-0.5 [&_a]:no-underline">
              {services.map((service, index) => {
                const Icon = serviceIcons[service.slug];
                const accent = getAccent(index);
                const href = `/services/${service.slug}`;

                return (
                  <SheetClose asChild key={service.slug}>
                    <Link
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-muted",
                        pathname === href
                          ? "bg-muted font-medium text-foreground"
                          : "text-foreground/80"
                      )}
                    >
                      {Icon && (
                        <span
                          className={cn(
                            "flex size-7 shrink-0 items-center justify-center rounded-full",
                            accent.badge
                          )}
                        >
                          <Icon className="size-3.5 text-white" />
                        </span>
                      )}
                      {service.name}
                    </Link>
                  </SheetClose>
                );
              })}

              <SheetClose asChild>
                <Link
                  href="/services"
                  className="group/all flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-brand-orange hover:bg-muted"
                >
                  View all services
                  <ArrowRight className="size-4 transition-transform group-hover/all:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              </SheetClose>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <SheetFooter className="gap-2 border-t">
          <SheetClose asChild>
            <Button
              asChild
              className="h-12 w-full bg-brand-orange text-base text-white hover:bg-brand-orange/90"
            >
              <Link href="/contact">Get a free quote</Link>
            </Button>
          </SheetClose>
          <Button asChild variant="outline" className="h-12 w-full text-base">
            <a href={siteConfig.phoneHref}>
              <Phone className="size-4" />
              Call {siteConfig.phone}
            </a>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
