"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function scrollAfterNavigation() {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  const hash = window.location.hash;
  if (hash) {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      root.style.scrollBehavior = previous;
      return;
    }
  }

  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  root.style.scrollBehavior = previous;
}

export function ScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      scrollAfterNavigation();
      window.requestAnimationFrame(scrollAfterNavigation);
    });
    const timeout = window.setTimeout(scrollAfterNavigation, 80);

    window.addEventListener("hashchange", scrollAfterNavigation);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.removeEventListener("hashchange", scrollAfterNavigation);
    };
  }, [pathname]);

  return null;
}
