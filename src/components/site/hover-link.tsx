"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

// Prefetch on intent (hover, focus, touch) instead of on viewport.
// Viewport prefetch fired a request for every link on screen, which burned ISR reads.
export default function Link({
  prefetch,
  onMouseEnter,
  onFocus,
  onTouchStart,
  ...props
}: ComponentProps<typeof NextLink>) {
  const [active, setActive] = useState(false);
  const resolved = prefetch === false ? false : active ? (prefetch ?? null) : false;

  return (
    <NextLink
      {...props}
      prefetch={resolved}
      onMouseEnter={(e) => {
        setActive(true);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        setActive(true);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        setActive(true);
        onTouchStart?.(e);
      }}
    />
  );
}
