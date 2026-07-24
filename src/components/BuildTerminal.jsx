/**
 * BuildTerminal — Animated terminal showing the build process
 */
import React, { useState, useEffect } from "react";
import { CODE_LINES } from "../data/siteData";

export default function BuildTerminal() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= CODE_LINES.length) {
      const timer = setTimeout(() => {
        setLineIdx(0);
        setCharIdx(0);
      }, 2000);
      return () => clearTimeout(timer);
    }

    const current = CODE_LINES[lineIdx];

    if (charIdx <= current.length) {
      const timer = setTimeout(() => setCharIdx((c) => c + 1), 26);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, 420);
      return () => clearTimeout(timer);
    }
  }, [lineIdx, charIdx]);

  return (
    <div className="tc-terminal" style={{ width: "100%", maxWidth: "420px" }}>
      {/* Title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "14px 18px",
          borderBottom: "1px solid var(--border-dark)",
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#FF3B5C",
          }}
        />
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#FFC94A",
          }}
        />
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#00E6C3",
          }}
        />
        <span
          className="tc-mono tc-mist"
          style={{ fontSize: 11, marginLeft: 8 }}
        >
          tcongs.build
        </span>
      </div>

      {/* Terminal body */}
      <div
        className="tc-mono"
        style={{
          padding: "20px",
          height: "200px",
          fontSize: 13,
          lineHeight: "24px",
        }}
      >
        {CODE_LINES.slice(0, lineIdx).map((line, i) => (
          <div
            key={i}
            className={line.startsWith("✔") ? "tc-cyan" : "tc-mist"}
          >
            {line}
          </div>
        ))}
        {lineIdx < CODE_LINES.length && (
          <div
            className={
              CODE_LINES[lineIdx].startsWith("✔") ? "tc-cyan" : "tc-mist"
            }
          >
            {CODE_LINES[lineIdx].slice(0, charIdx)}
            <span className="tc-cursor" />
          </div>
        )}
      </div>
    </div>
  );
}
