"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type BlurTextProps = {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  stepDuration?: number;
  trigger?: "view" | "load";
  color?: string;
  onAnimationComplete?: () => void;
};

export default function BlurText({
  text = "",
  delay = 80,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0,
  stepDuration = 0.35,
  trigger = "view",
  color,
  onAnimationComplete,
}: BlurTextProps) {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");
  const [inView, setInView] = useState(trigger === "load");
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (trigger === "load") return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(node);
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      setInView(true);
      observer.disconnect();
    }
    return () => observer.disconnect();
  }, [threshold, trigger]);

  const fromY = direction === "top" ? -28 : 28;

  return (
    <span
      ref={ref}
      className={`blur-text inline-flex flex-wrap ${className}`}
      style={{ color }}
    >
      {elements.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          className="inline-block will-change-[transform,filter,opacity]"
          initial={{ filter: "blur(12px)", opacity: 0, y: fromY }}
          animate={
            inView
              ? { filter: "blur(0px)", opacity: 1, y: 0 }
              : { filter: "blur(12px)", opacity: 0, y: fromY }
          }
          transition={{
            duration: stepDuration * 2,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={
            index === elements.length - 1 ? onAnimationComplete : undefined
          }
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && index < elements.length - 1 ? "\u00A0" : null}
        </motion.span>
      ))}
    </span>
  );
}
