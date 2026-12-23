"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const LogoScene = dynamic(
  () => import("@/components/three/logo-scene").then((mod) => mod.LogoScene),
  { ssr: false },
);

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
  const [intro, setIntro] = useState(0.35);
  const [drawn, setDrawn] = useState(false);
  const sceneReady = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;
    const minDuration = reduce ? 500 : 3400;

    if (reduce) {
      setProgress(100);
      setIntro(1);
    }

    const tick = (now: number) => {
      const elapsed = now - start;
      const timed = Math.min(100, (elapsed / minDuration) * 100);
      setProgress(sceneReady.current ? timed : Math.min(timed, 92));
      setIntro(Math.min(1, 0.35 + elapsed / 1800));
      if (elapsed < minDuration || (!sceneReady.current && elapsed < 5600)) {
        frame = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        window.setTimeout(() => setVisible(false), reduce ? 80 : 520);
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
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <motion.div
            className="logo-reveal relative h-[280px] w-[280px] sm:h-[340px] sm:w-[340px]"
            style={{
              ...revealStyle(progress),
              transformStyle: "preserve-3d",
              perspective: 900,
            }}
            initial={{ opacity: 1, scale: 0.88, rotateY: -22, y: 10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/logo.webp"
              alt="Asma Law Associates"
              width={280}
              height={154}
              priority
              className={`absolute inset-0 m-auto h-auto w-[78%] object-contain transition-opacity duration-500 ${
                drawn ? "opacity-0" : "opacity-100"
              }`}
            />
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                drawn ? "opacity-100" : "opacity-80"
              }`}
            >
              <LogoScene
                intro={intro}
                onReady={() => {
                  sceneReady.current = true;
                  setDrawn(true);
                }}
              />
            </div>
          </motion.div>
          <motion.p
            className="mt-3 font-[family-name:var(--font-cormorant)] text-3xl tracking-wide text-[#f7f4ee]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: progress > 28 ? 1 : 0, y: progress > 28 ? 0 : 12 }}
            transition={{ duration: 0.7 }}
          >
            Asma Law Associates
          </motion.p>
          <p
            className="mt-2 text-xs uppercase tracking-[0.28em] text-[#e5c284] transition-opacity duration-500"
            style={{ opacity: progress > 42 ? 1 : 0 }}
          >
            Advocates & Legal Consultants
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
