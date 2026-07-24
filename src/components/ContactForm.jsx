/**
 * ContactForm — Contact form with validation and success state
 */
import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [answer, setAnswer] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="tc-contact-success">
        <div className="tc-contact-success-icon">
          <CheckCircle2 size={26} className="tc-cyan" />
        </div>
        <h3 className="tc-display" style={{ fontSize: 24, fontWeight: 600 }}>
          Message sent
        </h3>
        <p className="tc-mist" style={{ fontSize: 14, maxWidth: 300 }}>
          We'll get back to you within one business day with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="tc-contact-form">
      <div className="tc-contact-input-wrapper">
        <User size={16} className="tc-contact-input-icon" />
        <input
          required
          type="text"
          placeholder="Full Name*"
          className="tc-input"
        />
      </div>

      <div className="tc-contact-input-wrapper">
        <Mail size={16} className="tc-contact-input-icon" />
        <input
          required
          type="email"
          placeholder="Email Address*"
          className="tc-input"
        />
      </div>

      <div className="tc-contact-input-wrapper">
        <Phone size={16} className="tc-contact-input-icon" />
        <input
          required
          type="tel"
          placeholder="Phone Number*"
          className="tc-input"
        />
      </div>

      <div className="tc-contact-input-wrapper">
        <MessageSquare size={16} className="tc-contact-input-icon-textarea" />
        <textarea
          required
          rows={4}
          placeholder="Tell us about your project*"
          className="tc-input"
          style={{ resize: "none", paddingLeft: 44 }}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <ShieldCheck size={16} className="tc-mist" style={{ flexShrink: 0 }} />
        <label
          className="tc-mist"
          style={{
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          Human verification: 10 + 3 =
          <input
            required
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            type="text"
            className="tc-input"
            style={{
              width: 64,
              padding: "6px 8px",
              fontSize: 14,
              textAlign: "center",
              borderRadius: 8,
            }}
          />
        </label>
      </div>

      <button
        type="submit"
        className="tc-btn-primary"
        style={{ marginTop: 4 }}
      >
        Send Message <Send size={15} />
      </button>
    </form>
  );
}
