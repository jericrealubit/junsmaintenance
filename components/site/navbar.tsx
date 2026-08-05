import Image from "next/image";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
import { siteConfig } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt={siteConfig.name}
            width={40}
            height={40}
            className="h-10 w-10"
            priority
          />
          <span className="hidden font-heading text-base font-semibold text-brand-navy sm:inline">
            {siteConfig.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Button
            asChild
            className="shrink-0 gap-2 rounded-full bg-brand-orange text-white hover:bg-brand-orange/90"
          >
            <a href={siteConfig.phoneHref}>
              <Phone className="size-4" />
              <span>{siteConfig.phone}</span>
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full overflow-y-auto sm:max-w-sm"
            >
              <SheetHeader>
                <SheetTitle>{siteConfig.name}</SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-md px-3 py-2 text-base font-medium hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <Separator />

              <div className="flex flex-col gap-1 px-4">
                <p className="mb-1 px-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  All Services
                </p>
                {services.map((service) => (
                  <SheetClose asChild key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="rounded-md px-3 py-1.5 text-sm text-foreground/80 hover:bg-muted"
                    >
                      {service.name}
                    </Link>
                  </SheetClose>
                ))}
              </div>

              <SheetFooter>
                <SheetClose asChild>
                  <Button asChild className="w-full">
                    <Link href="/contact">Get a Quote</Link>
                  </Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
