"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const items = [
  {
    title: "Personalized Care",
    copy: "Every client receives a tailored case strategy, with clear advice from the first consultation through the final order.",
    image: "/images/choose-care-scene.jpg",
    imageAlt: "An advocate explaining a tailored case plan to clients at a consultation table",
    imageClass: "choose-photo-care",
  },
  {
    title: "Skilled Litigators",
    copy: "Our advocates appear across Civil and High Courts, with steady preparation for hearings, stays, and trial work.",
    image: "/images/choose-court-scene.jpg",
    imageAlt: "An advocate presenting a case before the court during a hearing",
    imageClass: "choose-photo-court",
  },
  {
    title: "Discreet Advice",
    copy: "Sensitive family, criminal, and commercial matters stay private, with confidential counsel at every step.",
    image: "/images/choose-private-scene.jpg",
    imageAlt: "A private confidential meeting between a lawyer and a client in chambers",
    imageClass: "choose-photo-private",
  },
];

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function CommitmentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".choose-card"));

    const maxShift = () => {
      if (cards.length < 2) return 0;
      return Math.max(0, cards[cards.length - 1].offsetLeft - cards[0].offsetLeft);
    };

    const readProgress = () => {
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      return clamp(-section.getBoundingClientRect().top / total);
    };

    const render = (progress: number) => {
      const shift = maxShift();
      track.style.transform = `translate3d(${-progress * shift}px, 0, 0)`;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      const mapped = progress * Math.max(1, cards.length - 1);
      cards.forEach((card, index) => {
        const distance = mapped - index;
        const focus = clamp(1 - Math.abs(distance));
        card.style.setProperty("--focus", focus.toFixed(3));
        card.style.setProperty("--shift", distance.toFixed(3));
        card.classList.toggle("is-active", Math.abs(distance) < 0.45);
      });
    };

    const sync = () => render(readProgress());

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <section ref={sectionRef} className="choose-section">
      <div className="choose-stage">
        <div className="container-site choose-head">
          <p className="eyebrow">Our Commitment</p>
          <h2 className="display display-md mt-3">Why Clients Choose Us</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">
            A trusted Pakistani law firm providing careful counsel across
            Pakistan and for overseas clients.
          </p>
          <div className="choose-bar" aria-hidden>
            <span ref={barRef} />
          </div>
        </div>

        <div className="choose-viewport">
          <div ref={trackRef} className="choose-track">
            {items.map((item) => (
              <article key={item.title} className="choose-card">
                <div className="choose-card-media">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    quality={90}
                    priority
                    sizes="(max-width: 760px) 88vw, 980px"
                    className={`choose-card-image ${item.imageClass}`}
                  />
                </div>
                <div className="choose-card-body">
                  <h3 className="display text-[2rem]">{item.title}</h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">
                    {item.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
