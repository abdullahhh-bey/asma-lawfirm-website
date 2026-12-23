"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LogoScene = dynamic(
  () => import("@/components/three/logo-scene").then((mod) => mod.LogoScene),
  { ssr: false },
);

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(8);
  const [intro, setIntro] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const next = Math.min(100, 8 + elapsed / 22);
      setProgress(next);
      setIntro(Math.min(1, elapsed / 1400));
      if (elapsed < (reduce ? 400 : 2400) || next < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), reduce ? 80 : 420);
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
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="h-[280px] w-[280px] sm:h-[340px] sm:w-[340px]"
            initial={{ opacity: 0, scale: 0.72, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <LogoScene intro={intro} />
          </motion.div>
          <motion.p
            className="mt-2 font-[family-name:var(--font-cormorant)] text-3xl tracking-wide"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Asma Law Associates
          </motion.p>
          <p className="mt-2 text-xs uppercase tracking-[0.28em] text-[#e5c284]">
            Advocates & Legal Consultants
          </p>
          <div className="mt-8 h-[2px] w-56 overflow-hidden rounded-full bg-white/15">
            <motion.div
              className="h-full bg-[#c4a46a]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
