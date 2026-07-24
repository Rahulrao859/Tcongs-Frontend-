/**
 * CtaBanner — Call-to-action banner with glow background
 */
import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CtaBanner() {
  return (
    <section className="tc-section">
      <div className="tc-container">
        <Reveal>
          <div className="tc-cta-banner tc-grid-bg">
            {/* Background glow */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <div
                className="tc-glow tc-glow-animate"
                style={{
                  width: 288,
                  height: 288,
                  borderRadius: "50%",
                }}
              />
            </div>

            <div style={{ position: "relative" }}>
              <h2 className="tc-cta-title">
                Have an idea? Let's make it a product people actually use.
              </h2>
              <p className="tc-cta-desc">
                Book a 30-minute call. No deck, no pitch — just your goals and
                what it'll take to build them.
              </p>
              <button
                className="tc-btn-primary"
                style={{ marginTop: 32 }}
              >
                Launch Your Idea <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
