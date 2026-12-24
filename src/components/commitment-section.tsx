"use client";

import { FaintBackdrop } from "@/components/faint-backdrop";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Scale, ShieldCheck, Sparkles } from "lucide-react";

const items = [
  {
    icon: Sparkles,
    title: "Personalized Care",
    copy: "Tailored case strategy for every client.",
  },
  {
    icon: Scale,
    title: "Skilled Litigators",
    copy: "Experienced across Civil and High Courts.",
  },
  {
    icon: ShieldCheck,
    title: "Discreet Advice",
    copy: "Strict privacy for sensitive matters.",
  },
];

export function CommitmentSection() {
  return (
    <section className="section relative overflow-hidden">
      <FaintBackdrop />
      <div className="container-site relative z-10">
        <FadeContent>
          <div className="overflow-hidden rounded-[28px] border border-line bg-white/80 p-8 shadow-[var(--shadow)] lg:p-10">
            <p className="eyebrow">Our Commitment</p>
            <h2 className="display display-md mt-4">Why Clients Choose Us</h2>
            <p className="lead mt-4 max-w-2xl">
              A trusted Pakistani law firm providing careful counsel across
              Pakistan and for overseas clients.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {items.map((item, index) => (
                <FadeContent key={item.title} delay={index * 0.08}>
                  <SpotlightCard className="h-full p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-forest">
                      <item.icon size={18} />
                    </span>
                    <h3 className="mt-4 font-semibold text-forest">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.copy}</p>
                  </SpotlightCard>
                </FadeContent>
              ))}
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
