/**
 * Footer — Site footer with links, socials, and copyright
 */
import React from "react";
import { Globe, Mail } from "lucide-react";
import { SOLUTIONS } from "../data/siteData";

const LinkedinIcon = ({ size = 24, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="tc-footer">
      <div className="tc-container">
        <div className="tc-footer-grid">
          {/* Brand */}
          <div>
            <div className="tc-logo" style={{ marginBottom: 16 }}>
              <div
                className="tc-logo-icon"
                style={{ width: 34, height: 34, fontSize: 16 }}
              >
                T
              </div>
              <span className="tc-display" style={{ fontWeight: 600 }}>
                TCONGS INFOTECH
              </span>
            </div>
            <p className="tc-footer-desc">
              Digital solutions and development services for businesses building
              for scale.
            </p>
            <div className="tc-footer-socials">
              <a href="#" className="tc-footer-social" aria-label="LinkedIn">
                <LinkedinIcon size={16} />
              </a>
              <a href="#" className="tc-footer-social" aria-label="Website">
                <Globe size={16} />
              </a>
              <a href="#" className="tc-footer-social" aria-label="Email">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <p className="tc-footer-heading">Company</p>
            <div className="tc-footer-links">
              <span className="tc-footer-link">Home</span>
              <span className="tc-footer-link">Company</span>
              <span className="tc-footer-link">Connect</span>
              <span className="tc-footer-link">Careers</span>
            </div>
          </div>

          {/* Solutions Links */}
          <div>
            <p className="tc-footer-heading">Solutions</p>
            <div className="tc-footer-links">
              {SOLUTIONS.slice(0, 4).map((s) => (
                <span key={s.name} className="tc-footer-link">
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="tc-footer-heading">Connect</p>
            <button className="tc-btn-ghost" style={{ fontSize: 14, padding: "10px 20px" }}>
              Schedule a Meeting
            </button>
            <p className="tc-mist" style={{ fontSize: 13, marginTop: 16, lineHeight: 1.6 }}>
              hello@tcongs.com
              <br />
              +91 98765 43210
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="tc-footer-bottom tc-container">
        © 2026 Tcongs Infotech. All rights reserved.
      </div>
    </footer>
  );
}
