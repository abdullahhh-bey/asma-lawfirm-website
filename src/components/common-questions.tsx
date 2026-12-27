"use client";

import FadeContent from "@/components/react-bits/FadeContent";
import { homeFaqs } from "@/lib/site";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function CommonQuestions() {
  const [openQuestion, setOpenQuestion] = useState("");

  return (
    <section className="section faq-section">
      <div className="container-site faq-wrap">
        <FadeContent className="faq-heading">
          <p className="eyebrow">Client Guidance</p>
          <h2 className="display display-lg mt-4">Common questions</h2>
          <p className="lead mt-4">
            Tap a question to read a short, clear answer.
          </p>
        </FadeContent>

        <FadeContent delay={0.08} className="faq-list">
          {homeFaqs.map((item, index) => {
            const open = openQuestion === item.q;
            const panelId = `home-faq-${index}`;
            return (
              <article
                key={item.q}
                className={`faq-item${open ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenQuestion(open ? "" : item.q)}
                >
                  <span className="faq-question">{item.q}</span>
                  <ChevronDown className="faq-chevron" size={20} aria-hidden />
                </button>
                <div
                  id={panelId}
                  className="faq-panel"
                  data-open={open ? "true" : "false"}
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </FadeContent>

        <p className="faq-more">
          <Link href="/faq">See all questions</Link>
        </p>
      </div>
    </section>
  );
}
