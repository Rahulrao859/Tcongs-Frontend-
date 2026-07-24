/**
 * GlobeSignature — Animated network globe SVG visual
 */
import React from "react";
import { GLOBE_DOTS, GLOBE_LINES } from "../data/siteData";

export default function GlobeSignature() {
  return (
    <div className="tc-globe-wrapper">
      <div
        className="tc-glow tc-glow-animate"
        style={{
          position: "absolute",
          inset: "10%",
          borderRadius: "50%",
          opacity: 0.7,
        }}
      />
      <svg viewBox="0 0 300 220" style={{ position: "relative", width: "100%", height: "100%" }}>
        {/* Globe structure */}
        <circle cx="150" cy="110" r="95" fill="none" stroke="rgba(245,243,238,0.14)" />
        <ellipse cx="150" cy="110" rx="95" ry="32" fill="none" stroke="rgba(245,243,238,0.10)" />
        <ellipse cx="150" cy="110" rx="60" ry="95" fill="none" stroke="rgba(245,243,238,0.10)" />

        {/* Connection lines */}
        {GLOBE_LINES.map(([a, b], i) => (
          <line
            key={i}
            x1={GLOBE_DOTS[a][0]}
            y1={GLOBE_DOTS[a][1]}
            x2={GLOBE_DOTS[b][0]}
            y2={GLOBE_DOTS[b][1]}
            stroke="rgba(0,230,195,0.35)"
            strokeWidth="1"
          />
        ))}

        {/* Network nodes */}
        {GLOBE_DOTS.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.6"
            fill={i % 3 === 0 ? "#FF3B5C" : "#00E6C3"}
            className="tc-pulse-dot"
          />
        ))}
      </svg>
    </div>
  );
}
