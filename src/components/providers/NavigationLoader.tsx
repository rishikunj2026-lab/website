"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { RishikunjLoader } from "@/components/ui/RishikunjLoader";

function NavigationLoaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentRoute = `${pathname}${searchParams?.toString() ? `?${searchParams.toString()}` : ""}`;

  const [navigatingFrom, setNavigatingFrom] = useState<string | null>(null);
  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  // Clear timers when route changes
  useEffect(() => {
    clearTimers();
  }, [currentRoute]);

  // Show loader on internal link clicks if transition takes > 120ms
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      try {
        const dest = new URL(href, window.location.origin);
        if (dest.origin !== window.location.origin) return;
        const currentUrl = window.location.pathname + window.location.search;
        const nextUrl = dest.pathname + dest.search;
        if (currentUrl === nextUrl) return;

        clearTimers();
        delayTimerRef.current = setTimeout(() => {
          setNavigatingFrom(currentUrl);
        }, 120);
        safetyTimerRef.current = setTimeout(() => {
          setNavigatingFrom(null);
        }, 6000);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, []);

  const navigating = navigatingFrom !== null && navigatingFrom === currentRoute;

  if (!navigating) return null;

  return <RishikunjLoader fullScreen size="lg" />;
}

export function NavigationLoader() {
  return (
    <Suspense fallback={null}>
      <NavigationLoaderInner />
    </Suspense>
  );
}
