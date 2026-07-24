/**
 * App — Main application component
 * Composes all section components into the full Tcongs Infotech homepage
 */
import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import ProcessSection from "./components/ProcessSection";
import FaqSection from "./components/FaqSection";
import ContactSection from "./components/ContactSection";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div
      style={{
        background: "var(--base)",
        color: "var(--cloud)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <Header />
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <ContactSection />
      <CtaBanner />
      <Footer />
    </div>
  );
}
