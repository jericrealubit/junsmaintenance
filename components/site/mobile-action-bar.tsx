"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";

/**
 * Fixed Call / Get a quote bar, phones only.
 *
 * A phone call is this business's primary conversion, and in a sticky header it
 * scrolls out of reach on a small screen. The header's own phone button is
 * hidden below `sm` so the two never both show — see components/site/navbar.tsx.
 *
 * app/layout.tsx pads <main> to match, so this never covers the footer.
 */
export function MobileActionBar() {
  const pathname = usePathname();

  // The quote form is already the whole page here; a button pointing at it
  // would just be noise, so Call takes the full width instead.
  const showQuote = pathname !== "/contact";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80 sm:hidden">
      <div className="flex gap-2 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <Button
          asChild
          className="h-12 flex-1 bg-brand-orange text-base text-white hover:bg-brand-orange/90"
        >
          <a href={siteConfig.phoneHref}>
            <Phone className="size-4" />
            Call {siteConfig.phone}
          </a>
        </Button>

        {showQuote && (
          <Button asChild variant="outline" className="h-12 flex-1 text-base">
            <Link href="/contact">Get a quote</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
