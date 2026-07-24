/**
 * FaqSection — FAQ accordion grid with globe visual
 */
import React, { useState } from "react";
import Reveal from "./Reveal";
import FaqItem from "./FaqItem";
import GlobeSignature from "./GlobeSignature";
import { FAQS } from "../data/siteData";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="tc-section">
      <div className="tc-container">
        <div
          style={{
            display: "grid",
            gap: 64,
            alignItems: "start",
          }}
          className="tc-faq-layout"
        >
          <div>
            <Reveal>
              <p className="tc-section-eyebrow">GOT QUESTIONS?</p>
              <h2 className="tc-section-title">
                Frequently asked questions
              </h2>
              <p className="tc-section-desc">
                Everything you need to know before getting started with Tcongs
                Infotech.
              </p>
            </Reveal>

            <div className="tc-faq-grid" style={{ marginTop: 32 }}>
              {FAQS.map((faq, i) => (
                <Reveal key={i} delay={i * 60}>
                  <FaqItem
                    item={faq}
                    isOpen={openIdx === i}
                    onToggle={() =>
                      setOpenIdx(openIdx === i ? null : i)
                    }
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
