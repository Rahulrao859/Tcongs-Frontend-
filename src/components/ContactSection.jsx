/**
 * ContactSection — Contact form + company info grid
 */
import React from "react";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import GlobeSignature from "./GlobeSignature";

export default function ContactSection() {
  return (
    <section className="tc-section" style={{ background: "var(--surface)" }}>
      <div className="tc-container">
        <Reveal>
          <p className="tc-section-eyebrow">GET IN TOUCH</p>
          <h2 className="tc-section-title">
            Let's build something together
          </h2>
          <p className="tc-section-desc">
            Ready to start your next project? Reach out and we'll get back to
            you within one business day.
          </p>
        </Reveal>

        <div className="tc-contact-grid">
          {/* Form */}
          <Reveal delay={100}>
            <ContactForm />
          </Reveal>

          {/* Contact Info */}
          <Reveal delay={200}>
            <div className="tc-contact-info">
              <div className="tc-contact-info-item">
                <div className="tc-contact-info-icon">
                  <Mail size={18} className="tc-coral" />
                </div>
                <div>
                  <p className="tc-contact-info-label">Email</p>
                  <p className="tc-contact-info-value">hello@tcongs.com</p>
                </div>
              </div>

              <div className="tc-contact-info-item">
                <div className="tc-contact-info-icon">
                  <Phone size={18} className="tc-coral" />
                </div>
                <div>
                  <p className="tc-contact-info-label">Phone</p>
                  <p className="tc-contact-info-value">+91 98765 43210</p>
                </div>
              </div>

              <div className="tc-contact-info-item">
                <div className="tc-contact-info-icon">
                  <MapPin size={18} className="tc-coral" />
                </div>
                <div>
                  <p className="tc-contact-info-label">Location</p>
                  <p className="tc-contact-info-value">
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="tc-contact-info-item">
                <div className="tc-contact-info-icon">
                  <Globe size={18} className="tc-coral" />
                </div>
                <div>
                  <p className="tc-contact-info-label">Working Hours</p>
                  <p className="tc-contact-info-value">
                    Mon — Fri, 10:00 AM — 7:00 PM IST
                  </p>
                </div>
              </div>

              {/* Globe visual */}
              <div style={{ marginTop: 16 }}>
                <GlobeSignature />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
