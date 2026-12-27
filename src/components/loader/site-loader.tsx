"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

function revealStyle(progress: number): CSSProperties {
  const edge = Math.max(0, Math.min(100, progress));
  const solid = Math.max(0, edge - 18);
  return {
    ["--reveal-solid" as string]: `${solid}%`,
    ["--reveal-edge" as string]: `${edge}%`,
  };
}

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 500 : 3200;
    const start = performance.now();
    let frame = 0;

    if (reduce) setProgress(100);

    const tick = (now: number) => {
      const elapsed = now - start;
      setProgress(Math.min(100, (elapsed / duration) * 100));
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        window.setTimeout(() => setVisible(false), reduce ? 80 : 420);
      }
    };

    frame = requestAnimationFrame(tick);
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!visible) document.body.style.overflow = "";
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#021910] text-white"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <div
            className="logo-reveal flex w-[min(92vw,420px)] flex-col items-center"
            style={revealStyle(progress)}
          >
            <div className="flex h-[132px] w-[240px] items-center justify-center sm:h-[154px] sm:w-[280px]">
              <Image
                src="/images/logo.webp"
                alt="Asma Law Associates"
                width={280}
                height={154}
                priority
                className="h-auto w-full object-contain"
              />
            </div>
            <p className="mt-5 text-center font-[family-name:var(--font-cormorant)] text-3xl tracking-wide text-[#f7f4ee]">
              Asma Law Associates
            </p>
            <p className="mt-2 text-center text-xs uppercase tracking-[0.28em] text-[#e5c284]">
              Advocates & Legal Consultants
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
