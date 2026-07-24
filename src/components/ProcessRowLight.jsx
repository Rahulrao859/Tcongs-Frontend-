/**
 * ProcessRowLight — Timeline process step for the dark section (formerly light)
 */
import React from "react";
import { useReveal } from "../hooks/useReveal";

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

export default function ProcessRowLight({ item, index }) {
  const [ref, visible] = useReveal();
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="tc-process-row">
      <div
        className={`tc-fade-up ${visible ? "tc-visible" : ""}`}
        style={{ order: isEven ? 1 : 2, display: "flex", gap: "24px", position: "relative" }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "6px" }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: "600", color: "var(--cloud)", lineHeight: "1" }}>
            {item.step}
          </span>
          <div 
            style={{ 
              width: "2px", 
              background: "var(--coral)", 
              marginTop: "16px", 
              flex: 1,
              minHeight: "100px",
              opacity: visible ? 1 : 0,
              transformOrigin: "top",
              transform: visible ? "scaleY(1)" : "scaleY(0)",
              transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, opacity 0.8s ease 0.2s"
            }} 
          />
        </div>

        <div style={{ paddingBottom: "24px" }}>
          <h3 className="tc-process-title" style={{ fontSize: "28px" }}>{item.title}</h3>
          <p
            className="tc-process-sub"
            style={{ color: "var(--mist)", marginTop: "4px", fontSize: "15px", textTransform: "none" }}
          >
            {item.sub}
          </p>
          <p
            className="tc-process-desc"
            style={{ color: "var(--cloud)", marginTop: "12px", opacity: 0.85, fontSize: "16px" }}
          >
            {item.desc}
          </p>
        </div>
      </div>

      <div
        className={`tc-fade-up ${visible ? "tc-visible" : ""}`}
        style={{ transitionDelay: "120ms", order: isEven ? 2 : 1 }}
      >
        <div
          className="tc-process-visual"
          style={{
            background: "transparent",
            border: "none",
          }}
        >
          <img 
            src={IMAGES[index]} 
            alt={item.title} 
            style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "20px" }} 
          />
        </div>
      </div>
    </div>
  );
}
