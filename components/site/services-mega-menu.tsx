"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  NavUnderline,
  navLabelClasses,
  useAriaCurrent,
  useIsActive,
} from "@/components/site/nav-link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { services } from "@/content/services";
import { getAccent } from "@/lib/accent-colors";
import { BRICK_TILE_HALF_SIZE, BRICK_TILE_URL } from "@/lib/brick-pattern";
import { siteConfig } from "@/lib/constants";
import { serviceIcons } from "@/lib/service-icons";
import { cn } from "@/lib/utils";

export function ServicesMegaMenu() {
  const active = useIsActive("/services");
  const ariaCurrent = useAriaCurrent("/services");

  return (
    // Radix's Root renders its own <nav>, labelled "Main" by default — which
    // would duplicate the header's outer landmark. Name it for what it is.
    <NavigationMenu viewport={false} aria-label="Services">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            // Valid on a button, and the only non-visual signal that this
            // section is the current one — the underline can't carry it alone.
            aria-current={ariaCurrent}
            className={cn(
              navLabelClasses(active),
              // The trigger ships with its own muted hover/open background.
              // Strip it — in this header the underline is the only affordance.
              "h-auto bg-transparent hover:bg-transparent focus:bg-transparent",
              "data-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent"
            )}
          >
            Services
            <NavUnderline active={active} />
          </NavigationMenuTrigger>

          {/* Anchored to the viewport centre rather than the trigger's left
              edge, so a panel this wide can't run off the right of the screen.
              Tailwind v4 sets `translate`, not `transform`, so it composes with
              the primitive's zoom-in/out enter animation instead of fighting it. */}
          <NavigationMenuContent className="left-1/2 -translate-x-1/2">
            {/* Sized so the longest category name still sits on one line beside
                its badge — a wrapped label leaves the badge stranded between
                two lines. 56rem is the widest that clears the viewport at the
                lg breakpoint (1024px) where this menu first appears; the panel
                is centred on the trigger, which sits left of centre there. */}
            <div className="grid w-[min(56rem,calc(100vw-2rem))] gap-5 p-5 lg:grid-cols-[1fr_14rem]">
              <div className="flex flex-col gap-3">
                <p className="px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  All trades
                </p>

                <ul className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((service, index) => {
                    const Icon = serviceIcons[service.slug];
                    const accent = getAccent(index);

                    return (
                      <li key={service.slug}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={`/services/${service.slug}`}
                            className="group/service gap-2.5 px-2 py-2"
                          >
                            {Icon && (
                              <span
                                className={cn(
                                  "flex size-8 shrink-0 items-center justify-center rounded-full",
                                  accent.badge
                                )}
                              >
                                <Icon className="size-4 text-white" />
                              </span>
                            )}
                            <span className="font-medium">{service.name}</span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    );
                  })}
                </ul>

                <Separator />

                <NavigationMenuLink asChild>
                  <Link
                    href="/services"
                    className="group/all w-fit gap-1.5 px-2 py-2 font-medium text-brand-orange"
                  >
                    View all {services.length} services
                    <ArrowRight className="transition-transform group-hover/all:translate-x-0.5 motion-reduce:transition-none" />
                  </Link>
                </NavigationMenuLink>
              </div>

              <aside className="relative isolate overflow-hidden rounded-lg bg-brand-navy p-5 text-white">
                {/* Half-scale and dimmed: at full size the tile is only two
                    bricks wide in a rail this narrow, which reads as a grid
                    rather than as texture. */}
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 opacity-50"
                  style={{
                    backgroundImage: BRICK_TILE_URL,
                    backgroundSize: BRICK_TILE_HALF_SIZE,
                    backgroundRepeat: "repeat",
                  }}
                />
                <div className="flex flex-col gap-3">
                  <p className="font-heading text-lg leading-tight font-bold">
                    Not sure who you need?
                  </p>
                  <p className="text-sm text-white/80">
                    Describe the job and we&apos;ll work out the right trade for
                    it. Free quote, no obligation.
                  </p>
                  <NavigationMenuLink asChild>
                    <Button
                      asChild
                      className="h-10 justify-center bg-brand-orange text-white hover:bg-brand-orange/90"
                    >
                      <Link href="/contact">Get a free quote</Link>
                    </Button>
                  </NavigationMenuLink>
                  <a
                    href={siteConfig.phoneHref}
                    className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                  >
                    Or call {siteConfig.phone}
                  </a>
                </div>
              </aside>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
