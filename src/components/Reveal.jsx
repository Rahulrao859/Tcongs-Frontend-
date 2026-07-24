/**
 * Reveal — Wrapper component for scroll-triggered animations
 */
import React from "react";
import { useReveal } from "../hooks/useReveal";

export default function Reveal({ children, className = "", delay = 0, animation = "tc-fade-up" }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`${animation} ${visible ? "tc-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
