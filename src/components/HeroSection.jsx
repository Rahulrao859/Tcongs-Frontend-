/**
 * HeroSection — Main hero with headline, CTA, terminal animation & marquee
 */
import React from "react";
import { Terminal } from "lucide-react";
import Reveal from "./Reveal";
import BuildTerminal from "./BuildTerminal";
import { MARQUEE_ITEMS, STATS } from "../data/siteData";

export default function HeroSection() {
  return (
    <section className="tc-hero tc-grid-bg">
      {/* Background glows */}
      <div
        className="tc-glow tc-glow-animate"
        style={{
          position: "absolute",
          top: "-96px",
          left: "-96px",
          width: "384px",
          height: "384px",
          borderRadius: "50%",
        }}
      />
      <div
        className="tc-glow-cyan tc-glow-animate"
        style={{
          position: "absolute",
          top: "160px",
          right: "-96px",
          width: "384px",
          height: "384px",
          borderRadius: "50%",
          animationDelay: "2s",
        }}
      />

      <div className="tc-container" style={{ position: "relative" }}>
        {/* Badge */}
        <Reveal>
          <div className="tc-hero-badge">
            <span className="tc-hero-badge-dot">
              <Terminal size={13} color="#0B0C0F" />
            </span>
            <span className="tc-mono tc-mist" style={{ fontSize: 12 }}>
              TRUSTED BY BUSINESSES WORLDWIDE
            </span>
          </div>
        </Reveal>

        {/* Hero Grid */}
        <div className="tc-hero-grid">
          <div>
            <Reveal>
              <h1 className="tc-hero-title">
                Smart digital
                <br />
                solutions for
                <br />
                <span className="tc-gradient-text">modern business.</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="tc-hero-subtitle">
                We help brands grow with{" "}
                <strong>web, apps, and marketing</strong> solutions across the
                globe — built for scale from day one.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="tc-hero-actions">
                <button className="tc-btn-primary">Schedule a Meeting</button>
                <button className="tc-btn-ghost">View Services</button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="tc-hero-terminal-wrapper">
            <BuildTerminal />
          </Reveal>
        </div>

        {/* Stats Bar */}
        <Reveal delay={300}>
          <div className="tc-stats-bar">
            {STATS.map((stat, i) => (
              <div key={i} className="tc-stat-item">
                <div className="tc-stat-number tc-coral">{stat.number}</div>
                <div className="tc-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Marquee */}
      <div className="tc-marquee" style={{ marginTop: 48 }}>
        <div className="tc-marquee-track">
          {[...Array(2)].map((_, dup) => (
            <div
              key={dup}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 56,
                paddingRight: 56,
              }}
            >
              {MARQUEE_ITEMS.map((text) => (
                <span key={text} className="tc-marquee-item">
                  {text} <span className="tc-marquee-dot">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
