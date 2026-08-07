"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

/**
 * Is `href` the page we're on? `/` only ever matches itself; every other link
 * also matches its children, so /services stays lit on /services/tiling.
 */
export function useIsActive(href: string) {
  const pathname = usePathname();

  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * `aria-current` for a nav item: "page" only for the page you're literally on,
 * "true" for an ancestor section. Marking /services as "page" while you're on
 * /services/tiling would announce two current pages.
 */
export function useAriaCurrent(href: string): "page" | "true" | undefined {
  const pathname = usePathname();
  const active = useIsActive(href);

  if (!active) return undefined;
  return pathname === href ? "page" : "true";
}

/**
 * Shared label styling for the desktop header. Split out so the mega-menu
 * trigger — a <button>, not a <Link> — can wear the exact same clothes.
 *
 * The `group-data-transparent/header:*` variants react to the header's own
 * data-transparent attribute (set in navbar.tsx while it floats over a dark
 * hero). They're written out in full rather than composed at runtime because
 * Tailwind's JIT only sees literal class names — same constraint documented in
 * lib/accent-colors.ts.
 */
export function navLabelClasses(active: boolean) {
  return cn(
    "group/nav-link relative rounded-md px-3 py-2 text-sm font-medium",
    "transition-colors duration-200 motion-reduce:transition-none",
    "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
    active
      ? "text-foreground group-data-transparent/header:text-white"
      : "text-foreground/70 hover:text-foreground group-data-transparent/header:text-white/75 group-data-transparent/header:hover:text-white"
  );
}

/**
 * The signature: a brand-orange bar laid from the left edge, like a course of
 * brick going down. Echoes the running-bond motif drifting behind the hero
 * (lib/brick-pattern.ts). Active pages keep it laid; hovering lays it.
 */
export function NavUnderline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-3 bottom-1 h-[3px] origin-left rounded-full bg-brand-orange",
        "transition-transform duration-300 ease-out motion-reduce:transition-none",
        active ? "scale-x-100" : "scale-x-0 group-hover/nav-link:scale-x-100"
      )}
    />
  );
}

export function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const active = useIsActive(href);
  const ariaCurrent = useAriaCurrent(href);

  return (
    <Link
      href={href}
      aria-current={ariaCurrent}
      className={navLabelClasses(active)}
    >
      {children}
      <NavUnderline active={active} />
    </Link>
  );
}
