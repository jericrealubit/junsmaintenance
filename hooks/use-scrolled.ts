"use client";

import { useEffect, useState } from "react";

/**
 * True once the page has scrolled more than `offset` pixels from the top.
 *
 * A passive scroll listener rather than an IntersectionObserver sentinel: the
 * handler is a single comparison, coalesced to one call per animation frame, so
 * it costs nothing measurable — and unlike the observer approach it needs no
 * zero-height sentinel element propped up with negative margins.
 */
export function useScrolled(offset = 40) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > offset);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(read);
    };

    // Catch a restored scroll position — the page can mount already scrolled.
    read();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [offset]);

  return scrolled;
}
