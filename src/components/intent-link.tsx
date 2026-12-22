"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * next/link that prefetches on intent (hover, touch, keyboard focus) instead of when the link
 * scrolls into view. Every link on this site points to a static page, and the default fetches each
 * of them in full: scrolling the articles index sent 224 requests (1.4 MB) and the tech index 344,
 * every one of them running the Worker. Prefetching on intent keeps navigation quick and only
 * fetches the page the reader is about to open.
 *
 * Use this for every internal link; eslint.config.mjs rejects next/link elsewhere.
 */
export function IntentLink({
  onMouseEnter,
  onTouchStart,
  onFocus,
  ...props
}: Omit<ComponentProps<typeof Link>, "prefetch">) {
  const [intent, setIntent] = useState(false);
  return (
    <Link
      {...props}
      prefetch={intent ? null : false}
      onMouseEnter={(event) => {
        setIntent(true);
        onMouseEnter?.(event);
      }}
      onTouchStart={(event) => {
        setIntent(true);
        onTouchStart?.(event);
      }}
      onFocus={(event) => {
        setIntent(true);
        onFocus?.(event);
      }}
    />
  );
}
