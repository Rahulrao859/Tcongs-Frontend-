/**
 * FaqItem — Expandable FAQ accordion item
 */
import React from "react";
import { Plus, Minus } from "lucide-react";

export default function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div
      className={`tc-faq-item ${isOpen ? "open" : ""}`}
      onClick={onToggle}
    >
      <div className="tc-faq-question">
        <h3>{item.q}</h3>
        <span className="tc-faq-toggle">
          {isOpen ? (
            <Minus size={14} color="#0B0C0F" />
          ) : (
            <Plus size={14} />
          )}
        </span>
      </div>
      <div className={`tc-faq-answer ${isOpen ? "open" : ""}`}>
        <p>{item.a}</p>
      </div>
    </div>
  );
}
