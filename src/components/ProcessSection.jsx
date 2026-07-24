/**
 * ProcessSection — Unified sticky scroll process steps with a modern dark theme
 */
import React, { useState, useEffect, useRef } from "react";
import Reveal from "./Reveal";
import { PROCESS } from "../data/siteData";

import discoveryImg from "../assets/process_discovery.png";
import planningImg from "../assets/process_planning.png";
import designImg from "../assets/process_design.png";
import developmentImg from "../assets/process_development.png";
import testingImg from "../assets/process_testing.png";

const IMAGES = [
  discoveryImg,
  planningImg,
  designImg,
  developmentImg,
  testingImg,
];

function ProcessStep({ item, index, activeIndex, onVisible }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onVisible(index);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [index, onVisible]);

  const isActive = activeIndex === index;
  const isPast = index < activeIndex;

  return (
    <div ref={ref} style={{ display: "flex", gap: "32px", position: "relative", minHeight: "280px" }}>
      {/* Left side: Timeline Number and Line */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "40px" }}>
        <span style={{ 
          fontFamily: "var(--font-display)", 
          fontSize: "24px", 
          fontWeight: "700", 
          color: isActive || isPast ? "var(--coral)" : "var(--mist)",
          transition: "color 0.4s ease"
        }}>
          {item.step}
        </span>
        {/* Connecting Line */}
        {index !== PROCESS.length - 1 && (
          <div style={{ 
            width: "2px", 
            flex: 1, 
            background: isActive || isPast ? "var(--coral)" : "rgba(255,255,255,0.1)",
            marginTop: "16px",
            marginBottom: "16px",
            transition: "background 0.4s ease"
          }} />
        )}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: "64px", opacity: isActive ? 1 : 0.4, transition: "opacity 0.4s ease" }}>
        <h3 className="tc-process-title" style={{ fontSize: "32px", color: "var(--cloud)" }}>{item.title}</h3>
        <p className="tc-process-sub" style={{ color: "var(--cyan)", marginTop: 8, fontSize: "14px", textTransform: "none" }}>
          {item.sub}
        </p>
        <p className="tc-process-desc" style={{ color: "var(--mist)", marginTop: "16px", fontSize: "16px", lineHeight: "1.7", maxWidth: "400px" }}>
          {item.desc}
        </p>
        
        {/* Mobile-only Image */}
        <div className="tc-process-mobile-image-wrapper" style={{ marginTop: "32px" }}>
          <img src={IMAGES[index]} alt={item.title} style={{ width: "100%", borderRadius: "16px" }} />
        </div>
      </div>
    </div>
  );
}

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="tc-section" id="process" style={{ background: "var(--base)", position: "relative" }}>
      <div className="tc-container">
        <Reveal>
          <p className="tc-section-eyebrow" style={{ color: "var(--coral)" }}>OUR PROCESS, YOUR GROWTH</p>
          <h2 className="tc-section-title" style={{ color: "var(--cloud)" }}>From idea to scalable digital solution.</h2>
          <p className="tc-section-desc" style={{ color: "var(--mist)" }}>
            At Tcongs Infotech, we follow a proven process to turn ideas into high-performing products — strategy through execution, in that order.
          </p>
        </Reveal>

        <div className="tc-process-sticky-grid">
          {/* Left Column: Steps */}
          <div className="tc-process-scroll-column">
            {PROCESS.map((item, i) => (
              <ProcessStep 
                key={item.step} 
                item={item} 
                index={i} 
                activeIndex={activeIndex} 
                onVisible={setActiveIndex} 
              />
            ))}
          </div>

          {/* Right Column: Sticky Images */}
          <div className="tc-process-sticky-column">
            <div className="tc-process-image-container">
              {IMAGES.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={PROCESS[i].title}
                  className={`tc-process-sticky-image ${activeIndex === i ? "active" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
