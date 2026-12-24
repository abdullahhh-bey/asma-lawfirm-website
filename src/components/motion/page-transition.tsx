"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export function PageTransition() {
  const pathname = usePathname();
  const first = useRef(true);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    setActive(true);
    const timeout = window.setTimeout(() => setActive(false), 420);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {active ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="absolute inset-0 bg-[#021910]"
            initial={{ x: "-100%" }}
            animate={{ x: ["-100%", "0%", "0%", "100%"] }}
            transition={{
              duration: 0.42,
              times: [0, 0.38, 0.52, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
          />
          <motion.div
            className="absolute top-0 h-full w-[3px] bg-[#c4a46a]"
            initial={{ x: "-10vw", opacity: 0 }}
            animate={{ x: ["-10vw", "110vw"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
