/**
 * TCONGS INFOTECH — Static Data & Constants
 * All content, copy, and configuration data in one place
 */

import {
  Code2,
  Smartphone,
  ShoppingCart,
  Megaphone,
  Palette,
  TrendingUp,
} from "lucide-react";

/* ── NAVIGATION ────────────────────────────────────────────── */
export const NAV_LINKS = [
  { label: "Home", active: true },
  { label: "Company" },
  { label: "Solution", dropdown: true },
  { label: "Connect" },
];

/* ── SOLUTIONS / SERVICES ──────────────────────────────────── */
export const SOLUTIONS = [
  {
    icon: Code2,
    name: "Web & App Development",
    tag: "FOR BUSINESSES",
    desc: "Custom sites and apps built to handle real traffic, not just demo day.",
  },
  {
    icon: Smartphone,
    name: "Software Development",
    tag: "CUSTOM SOLUTIONS",
    desc: "Internal tools and platforms shaped around how your team actually works.",
  },
  {
    icon: ShoppingCart,
    name: "E-commerce Solutions",
    tag: "ONLINE SELLERS",
    desc: "Storefronts, checkout, and inventory systems that scale with demand.",
  },
  {
    icon: Megaphone,
    name: "Digital Marketing",
    tag: "GROWTH FOCUSED",
    desc: "Campaigns tied to pipeline and revenue, not vanity impressions.",
  },
  {
    icon: Palette,
    name: "Branding & UI/UX",
    tag: "CREATIVE DESIGN",
    desc: "Interfaces people trust on first look and remember after they leave.",
  },
  {
    icon: TrendingUp,
    name: "Business Growth",
    tag: "SCALING BUSINESS",
    desc: "Roadmaps that turn a working product into a growing business.",
  },
];

/* ── PROCESS / TIMELINE ────────────────────────────────────── */
export const PROCESS = [
  {
    step: "01",
    title: "Discovery",
    sub: "Business & Market Analysis",
    desc: "We understand your business goals, target audience, and competitors — the input that shapes every decision after it.",
  },
  {
    step: "02",
    title: "Planning",
    sub: "Strategy & Architecture",
    desc: "We map project plans, user flows, and system architecture so development moves in one direction, not three.",
  },
  {
    step: "03",
    title: "Design",
    sub: "UI/UX & Branding",
    desc: "Interfaces get built around how people actually use them — clarity first, decoration second.",
  },
  {
    step: "04",
    title: "Development",
    sub: "Web & App Development",
    desc: "We build fast, scalable, and secure websites and applications using modern technologies tailored to your business needs.",
  },
  {
    step: "05",
    title: "Testing",
    sub: "Quality Assurance",
    desc: "We test every feature to ensure performance, security, and usability before anything reaches your users.",
  },
];

/* ── FAQ ───────────────────────────────────────────────────── */
export const FAQS = [
  {
    q: "What services does Tcongs Infotech offer?",
    a: "We offer web development, mobile app development, custom software solutions, eCommerce management, and digital marketing services to help businesses grow online.",
  },
  {
    q: "How long does it take to build a website or app?",
    a: "Most websites take 2–4 weeks and apps take 6–10 weeks, depending on scope. You'll get a clear timeline in your proposal before work begins.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We're based in Mumbai and work with clients across time zones, with async updates and scheduled calls that fit your hours.",
  },
  {
    q: "Can you help grow my business after development?",
    a: "Yes — digital marketing, SEO, and marketplace optimization are ongoing services we offer once your product is live.",
  },
  {
    q: "What makes Tcongs Infotech different?",
    a: "8+ years building for scale, a fixed process from discovery to launch, and one team accountable for the whole product — not separate vendors per feature.",
  },
  {
    q: "How can I get started?",
    a: "Fill out the project form below or book a free call. You'll hear back within one business day with next steps.",
  },
];

/* ── TERMINAL LINES ────────────────────────────────────────── */
export const CODE_LINES = [
  "$ tcongs init your-idea",
  "> analyzing business goals ...",
  "> scaffolding architecture ...",
  "> shipping to production ...",
  "✔ build complete — live in 3.2s",
];

/* ── MARQUEE ITEMS ─────────────────────────────────────────── */
export const MARQUEE_ITEMS = [
  "Web Development",
  "App Development",
  "E-commerce",
  "Digital Marketing",
  "UI/UX Design",
  "Business Growth",
  "Custom Software",
  "SEO Strategy",
];

/* ── STATS ─────────────────────────────────────────────────── */
export const STATS = [
  { number: "8+", label: "Years Experience" },
  { number: "200+", label: "Projects Delivered" },
  { number: "50+", label: "Global Clients" },
  { number: "99%", label: "Client Satisfaction" },
];

/* ── GLOBE DOTS ────────────────────────────────────────────── */
export const GLOBE_DOTS = [
  [60, 70], [120, 45], [180, 90], [230, 55], [90, 130], [150, 150],
  [210, 140], [270, 100], [40, 160], [260, 180], [140, 30], [190, 190],
];

export const GLOBE_LINES = [
  [0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [5, 6], [6, 7], [4, 8], [5, 9], [1, 10], [6, 11],
];
