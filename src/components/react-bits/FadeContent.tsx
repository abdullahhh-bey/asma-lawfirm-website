"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type FadeContentProps = {
  children: ReactNode;
  blur?: boolean;
  duration?: number;
  delay?: number;
  threshold?: number;
  initialOpacity?: number;
  className?: string;
};

export default function FadeContent({
  children,
  blur = true,
  duration = 0.9,
  delay = 0,
  threshold = 0.12,
  initialOpacity = 0,
  className = "",
}: FadeContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { autoAlpha: 1, filter: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          autoAlpha: initialOpacity,
          filter: blur ? "blur(10px)" : "none",
          y: 24,
        },
        {
          autoAlpha: 1,
          filter: "blur(0px)",
          y: 0,
          duration,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: `top ${(1 - threshold) * 100}%`,
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [blur, delay, duration, initialOpacity, threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
