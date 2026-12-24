"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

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
  duration = 0.7,
  delay = 0,
  initialOpacity = 0,
  className = "",
}: FadeContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { autoAlpha: 1, filter: "none", y: 0 });
      return;
    }

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      gsap.to(el, {
        autoAlpha: 1,
        filter: "blur(0px)",
        y: 0,
        duration,
        delay,
        ease: "power2.out",
        overwrite: true,
      });
    };

    gsap.set(el, {
      autoAlpha: initialOpacity,
      filter: blur ? "blur(8px)" : "none",
      y: 18,
    });

    const inView = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < vh * 0.96 && rect.bottom > 0;
    };

    if (inView()) {
      play();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(el);

    const fallback = window.setTimeout(() => {
      if (inView()) play();
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [blur, delay, duration, initialOpacity]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
