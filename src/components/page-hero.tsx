"use client";

import { FaintBackdrop } from "@/components/faint-backdrop";
import BlurText from "@/components/react-bits/BlurText";
import FadeContent from "@/components/react-bits/FadeContent";
import { motion } from "framer-motion";

export function PageHero({
  eyebrow,
  title,
  description,
  faintImage = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  faintImage?: boolean;
}) {
  return (
    <section className="page-hero-blend grain relative overflow-hidden border-b border-line">
      {faintImage ? <FaintBackdrop /> : null}
      <div className="container-site relative z-10 py-20">
        <FadeContent>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display display-lg mt-5 max-w-4xl">
            <BlurText text={title} trigger="load" className="display display-lg" />
          </h1>
          <motion.div
            className="mt-6 h-px w-28 origin-left bg-gold"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <p className="lead mt-6 max-w-2xl">{description}</p>
        </FadeContent>
      </div>
      <div className="page-hero-rule" />
    </section>
  );
}
