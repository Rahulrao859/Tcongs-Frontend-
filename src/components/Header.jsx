/**
 * Header — Sticky navigation bar with dropdown and mobile menu
 */
import React, { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { NAV_LINKS, SOLUTIONS } from "../data/siteData";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="tc-header">
      <div className="tc-header-inner">
        {/* Logo */}
        <div className="tc-logo">
          <div className="tc-logo-icon">T</div>
          <span className="tc-logo-text">
            TCONGS <span className="tc-logo-sub">INFOTECH</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="tc-nav">
          {NAV_LINKS.map((link) => (
            <div key={link.label} className="tc-nav-group">
              <button
                className={`tc-nav-link ${link.active ? "active" : ""}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                {link.label}
                {link.dropdown && <ChevronDown size={14} />}
              </button>

              {link.dropdown && (
                <div className="tc-nav-dropdown">
                  {SOLUTIONS.map((s) => (
                    <div key={s.name} className="tc-nav-dropdown-item">
                      <s.icon size={16} className="tc-coral" style={{ flexShrink: 0 }} />
                      <span>{s.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="tc-header-cta">
          <button className="tc-btn-primary" style={{ fontSize: 14, padding: "10px 20px" }}>
            Launch Your Idea <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="tc-menu-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="tc-mobile-menu">
          {NAV_LINKS.map((link) => (
            <span
              key={link.label}
              className={`tc-nav-link ${link.active ? "active" : ""}`}
              style={{ fontSize: 16 }}
            >
              {link.label}
            </span>
          ))}
          <button
            className="tc-btn-primary"
            style={{ width: "100%", marginTop: 8 }}
          >
            Launch Your Idea
          </button>
        </div>
      )}
    </header>
  );
}
