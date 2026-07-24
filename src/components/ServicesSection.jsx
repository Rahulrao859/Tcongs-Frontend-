/**
 * ServicesSection — Grid of service/solution cards
 */
import React from "react";
import Reveal from "./Reveal";
import { SOLUTIONS } from "../data/siteData";

export default function ServicesSection() {
  return (
    <section className="tc-section">
      <div className="tc-container">
        <Reveal>
          <p className="tc-section-eyebrow">WE ARE GREAT AT</p>
          <h2 className="tc-section-title">
            Digital solutions &amp; development services
          </h2>
          <p className="tc-section-desc">
            Scalable systems for businesses that plan to still be scaling next
            year.
          </p>
        </Reveal>

        <div className="tc-services-grid">
          {SOLUTIONS.map((solution, i) => (
            <Reveal key={solution.name} delay={i * 70}>
              <div className="tc-card tc-service-card">
                <div className="tc-service-icon">
                  <solution.icon size={20} className="tc-coral" />
                </div>
                <p className="tc-service-tag">{solution.tag}</p>
                <h3 className="tc-service-name">{solution.name}</h3>
                <p className="tc-service-desc">{solution.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
