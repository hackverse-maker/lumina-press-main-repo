"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Layers,
  Globe,
  Cpu,
  Database,
  ShieldCheck,
  Terminal,
  Cloud,
  Settings,
  Activity,
  Sparkles,
  Lock,
  Server,
  Code2,
  Smartphone,
  Network,
  Check,
  Send,
  HelpCircle
} from "lucide-react";

// --- CUSTOM TECH LOGOS IN GOLD MONOCHROME (SVGs) ---
const TechLogos = {
  React: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  Nextjs: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9 17V9l6 8v-8" />
    </svg>
  ),
  Nodejs: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" />
      <path d="M12 6.5v11" />
      <path d="M7 9.5l5 3 5-3" />
    </svg>
  ),
  TypeScript: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <path d="M7 10h4m-2 0v6M14 11.5c.5-.5 1-.8 1.5-.8.8 0 1.2.4 1.2 1 0 .6-.4 1-1.2 1.3l-1.5.5c-1 .3-1.5 1-1.5 1.8 0 .8.6 1.4 1.5 1.4.8 0 1.5-.4 2-1" />
    </svg>
  ),
  Python: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2c-2.7 0-4.5 1-4.5 3.5h4.5v1h-6C4 6.5 3 8 3 10.7c0 2.7 1.2 4.3 3.5 4.3h1v-1.5c0-2 1.5-3.5 3.5-3.5h4.5v-1.5C16.5 4 15.5 2 12 2z" />
      <path d="M12 22c2.7 0 4.5-1 4.5-3.5h-4.5v-1h6c2 0 3-1.5 3-4.2 0-2.7-1.2-4.3-3.5-4.3h-1v1.5c0 2-1.5 3.5-3.5 3.5H8.5V17c0 4.3 1 6.5 4.5 6.5z" />
      <circle cx="9.5" cy="4.5" r="0.75" fill="currentColor" />
      <circle cx="14.5" cy="19.5" r="0.75" fill="currentColor" />
    </svg>
  ),
  AWS: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.42-1.04-1.21-1.88-2.2-2.4A5.5 5.5 0 0 0 4 12c0 .4.04.8.11 1.2A3 3 0 0 0 3.5 19H17.5z" />
      <path d="M12 11.5v4" />
      <path d="M9.5 13.5l2.5-2 2.5 2" />
    </svg>
  ),
  Docker: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 13.5c0-1-1-2-2-2h-3v4h3c1 0 2-1 2-2zM2 13.5c0-1 1-2 2-2h3v4H4c-1 0-2-1-2-2z" />
      <rect x="8" y="11.5" width="8" height="4" rx="1" />
      <rect x="9" y="8.5" width="6" height="3" rx="1" />
      <rect x="10" y="5.5" width="4" height="3" rx="0.5" />
      <path d="M4 17.5c3 1.5 7 1.5 10 0s4-1.5 6 0" />
    </svg>
  ),
  Kubernetes: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z" strokeLinejoin="round" />
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  PostgreSQL: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M12 6v12M8 10h8M9 14h6" />
    </svg>
  ),
  MongoDB: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2s4 4 4 8c0 3-1.8 6-4 8-2.2-2-4-5-4-8 0-4 4-8 4-8z" />
      <path d="M12 2v16" />
      <path d="M10 14c1 1 3 1 4 0" />
    </svg>
  ),
  GitHub: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  Figma: () => (
    <svg className="w-10 h-10 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3h3v5h-3A2.5 2.5 0 0 1 5 5.5z" />
      <path d="M5 12a2.5 2.5 0 0 1 2.5-2.5h3v5h-3A2.5 2.5 0 0 1 5 12z" />
      <path d="M5 18.5A2.5 2.5 0 0 1 7.5 16h3v3a2.5 2.5 0 0 1-2.5 2.5h-.5A2.5 2.5 0 0 1 5 18.5z" />
      <path d="M13.5 3h3a2.5 2.5 0 0 1 2.5 2.5v0A2.5 2.5 0 0 1 16.5 8h-3V3z" />
      <path d="M13.5 10h3a2.5 2.5 0 0 1 2.5 2.5v0a2.5 2.5 0 0 1-2.5 2.5h-3v-5z" />
    </svg>
  )
};

export default function TechPage() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  // Smooth scroll handler
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  // Stack data
  const stackCards = [
    {
      title: "Frontend Development",
      items: ["React", "Next.js", "TypeScript"],
      icon: Code2,
      description: "Building immersive, user-centric, and blazing-fast interface environments."
    },
    {
      title: "Backend Development",
      items: ["Node.js", "Python", "APIs"],
      icon: Server,
      description: "Creating highly performant, secure, and architecturally sound server architectures."
    },
    {
      title: "Mobile Applications",
      items: ["iOS", "Android", "Cross-platform"],
      icon: Smartphone,
      description: "Developing native and unified multi-platform experiences with smooth flows."
    },
    {
      title: "Cloud Infrastructure",
      items: ["AWS", "Azure", "DevOps"],
      icon: Cloud,
      description: "Deploying automated, fail-safe, and infinitely elastic server setups."
    },
    {
      title: "AI & Automation",
      items: ["Machine Learning", "AI Integrations", "Workflow Automation"],
      icon: Cpu,
      description: "Infusing systems with predictive modeling, custom LLMs, and process accelerators."
    },
    {
      title: "Security & Performance",
      items: ["Secure Architecture", "Optimization", "Monitoring"],
      icon: ShieldCheck,
      description: "Enforcing absolute physical-to-logical layer protection and real-time audits."
    }
  ];

  // Timeline process steps
  const processSteps = [
    { num: "01", title: "Discovery", desc: "Understanding objectives, architectural audits, and scope alignment." },
    { num: "02", title: "Strategy", desc: "Selecting stacks, outlining infrastructure, and roadmap scheduling." },
    { num: "03", title: "Design", desc: "Crafting wireframes, interaction models, and cohesive systems." },
    { num: "04", title: "Development", desc: "Writing modular, clean, and highly optimized code components." },
    { num: "05", title: "Testing", desc: "Subjecting builds to security audits, performance profiling, and QA." },
    { num: "06", title: "Deployment", desc: "Automating cloud release cycles and enforcing safe configurations." },
    { num: "07", title: "Support", desc: "Providing 24/7 logging audits, continuous updates, and scaling patches." }
  ];

  // Core technologies list
  const coreTech = [
    { name: "React", logo: TechLogos.React },
    { name: "Next.js", logo: TechLogos.Nextjs },
    { name: "Node.js", logo: TechLogos.Nodejs },
    { name: "TypeScript", logo: TechLogos.TypeScript },
    { name: "Python", logo: TechLogos.Python },
    { name: "AWS", logo: TechLogos.AWS },
    { name: "Docker", logo: TechLogos.Docker },
    { name: "Kubernetes", logo: TechLogos.Kubernetes },
    { name: "PostgreSQL", logo: TechLogos.PostgreSQL },
    { name: "MongoDB", logo: TechLogos.MongoDB },
    { name: "GitHub", logo: TechLogos.GitHub },
    { name: "Figma", logo: TechLogos.Figma }
  ];

  // Value props left
  const valueProps = [
    { title: "Scalable Architecture", desc: "Engineered to withstand surge loads and linear capacity additions without performance degradation." },
    { title: "High Performance", desc: "Utilizing modern server caching, light builds, and edge routes to secure sub-second load indexes." },
    { title: "Enterprise Security", desc: "Strict adherence to secure coding standards, automated vulnerability testing, and end-to-end data encryption." },
    { title: "Future-Proof Solutions", desc: "Abstracted codebase setups that allow updates and modular feature swaps without full system rewrites." },
    { title: "Cloud Native Infrastructure", desc: "Exploiting modern serverless computing, orchestration nodes, and automated pipeline delivery models." }
  ];

  // FAQs
  const faqs = [
    {
      q: "What technologies do you use?",
      a: "We specialize in state-of-the-art architectures. Our default stack leverages React and Next.js for frontend layers, Node.js and Python for robust APIs, and cloud-native hosting (AWS/Azure) structured through Docker and Kubernetes. We select the specific toolset depending on your system requirements."
    },
    {
      q: "Do you develop custom software?",
      a: "Yes, we build customized digital platforms tailored specifically for your operational objectives. Rather than template configurations, we engineer tailored code bases from the ground up to ensure performance efficiency, security, and unique product execution."
    },
    {
      q: "Can you modernize existing systems?",
      a: "Absolutely. We specialize in system upgrades, legacy codebase refactoring, migrating monolith systems to serverless or cloud microservices, and implementing physical-layer security configurations. We verify clean integrations with zero system downtime."
    },
    {
      q: "Do you provide ongoing support?",
      a: "Yes. Post-launch support includes real-time vulnerability checks, server health reports, automatic backup deployments, dependency updates, and feature scale extensions depending on your operational tier requirements."
    },
    {
      q: "Do you build cloud-based solutions?",
      a: "Yes, we are cloud-first developers. We build highly distributed, elastic, and failure-tolerant database systems and app layers utilizing AWS, Azure, PostgreSQL, and PostgreSQL replication nodes, automated using modern DevOps workflows."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white overflow-hidden font-sans pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative pt-44 pb-24 md:pt-60 md:pb-40 px-6 overflow-hidden flex items-center justify-center border-b border-white/[0.03]">
        {/* Subtle Orbit Grid lines */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,178,111,0.06)_0%,transparent_65%)] pointer-events-none -z-5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[70%] aspect-square max-w-[800px] pointer-events-none -z-10 opacity-30">
          <svg viewBox="0 0 800 800" className="w-full h-full text-[#D4B26F] animate-spin-slow">
            <circle cx="400" cy="400" r="180" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="6 6" />
            <circle cx="400" cy="400" r="280" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 9" />
            <circle cx="400" cy="400" r="380" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 12" />
          </svg>
        </div>

        <div className="container-tight max-w-[1400px] mx-auto text-center relative z-10">
          <div className="flex flex-col items-center space-y-6 max-w-4xl mx-auto">
            {/* Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4B26F]/10 border border-[#D4B26F]/20 text-[#D4B26F] text-[10px] font-bold uppercase tracking-[0.25em]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium Engineering</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.95]"
            >
              TECHNOLOGY
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg sm:text-2xl md:text-3xl font-light text-[#D4B26F] tracking-wide"
            >
              Building Scalable Digital Solutions
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="text-sm sm:text-base md:text-lg text-neutral-400 font-normal leading-relaxed max-w-2xl text-balance pt-2"
            >
              We leverage modern technologies, AI-powered solutions, cloud infrastructure, automation, and scalable architectures to help businesses grow and innovate.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 w-full sm:w-auto"
            >
              <button
                onClick={() => handleScrollTo("tech-stack")}
                className="px-8 py-4 bg-[#D4B26F] text-black rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:bg-white hover:scale-[1.03] active:scale-95 shadow-lg w-full sm:w-auto"
              >
                Explore Technologies
              </button>
              <Link href="/contact" className="w-full sm:w-auto">
                <span className="block px-8 py-4 border-2 border-white/20 hover:border-[#D4B26F] text-white rounded-full font-bold text-sm tracking-wider uppercase text-center transition-all duration-300 hover:bg-[#D4B26F]/5 hover:scale-[1.03] active:scale-95 w-full">
                  Contact Us
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TECHNOLOGY STACK SECTION */}
      <section id="tech-stack" className="py-24 md:py-36 px-6 relative border-b border-white/[0.03]">
        <div className="container-tight max-w-[1200px] mx-auto">
          {/* Header */}
          <div className="text-center md:text-left mb-16 md:mb-24">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4B26F] block mb-3">Capabilities</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-0">
              Our Technology Expertise
            </h2>
            <div className="h-0.5 w-20 bg-[#D4B26F] mt-6 mx-auto md:mx-0" />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stackCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group relative bg-[#121212] border border-white/5 hover:border-[#D4B26F]/30 rounded-2xl p-8 transition-all duration-500 shadow-xl overflow-hidden"
                >
                  {/* Subtle hover background glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,178,111,0.03),transparent_60%)] pointer-events-none" />

                  {/* Icon Frame */}
                  <div className="h-12 w-12 rounded-xl bg-[#D4B26F]/5 border border-[#D4B26F]/10 flex items-center justify-center mb-8 text-[#D4B26F] transition-all group-hover:scale-110 group-hover:bg-[#D4B26F]/10">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Card Title */}
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
                    {card.description}
                  </p>

                  {/* Horizontal line */}
                  <div className="w-full h-px bg-white/5 my-4" />

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {card.items.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-bold text-neutral-300 bg-white/[0.04] border border-white/5 px-2.5 py-1 rounded-full group-hover:border-[#D4B26F]/20 group-hover:text-white transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DEVELOPMENT PROCESS SECTION */}
      <section className="py-24 md:py-36 px-6 relative bg-[#0D0D0D] border-b border-white/[0.03]">
        <div className="container-tight max-w-[1200px] mx-auto">
          {/* Header */}
          <div className="text-center md:text-left mb-20">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4B26F] block mb-3">Workflow</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-0">
              How We Build Solutions
            </h2>
            <div className="h-0.5 w-20 bg-[#D4B26F] mt-6 mx-auto md:mx-0" />
          </div>

          {/* Timeline - Horizontal for Desktop, Vertical for Mobile */}
          <div className="relative mt-12">
            {/* Desktop Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 hidden lg:block z-0" />

            {/* Process list */}
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 lg:gap-4 relative z-10">
              {processSteps.map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left group"
                >
                  {/* Circle number */}
                  <div className="relative flex items-center justify-center mb-6 lg:mb-8">
                    {/* Ring for desktop connection */}
                    <div className="absolute h-16 w-16 bg-[#0D0D0D] rounded-full border border-white/5 -z-10" />

                    <div className="h-12 w-12 rounded-full bg-[#121212] border border-white/10 group-hover:border-[#D4B26F] text-[#D4B26F] font-bold text-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg group-hover:shadow-[#D4B26F]/10">
                      {step.num}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-[#D4B26F] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed max-w-xs mx-auto lg:mx-0 px-2 lg:px-0">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE TECHNOLOGIES SECTION */}
      <section className="py-24 md:py-36 px-6 relative border-b border-white/[0.03]">
        <div className="container-tight max-w-[1000px] mx-auto text-center">
          {/* Header */}
          <div className="mb-16 md:mb-24">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4B26F] block mb-3">Integrations</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-0">
              Technologies We Work With
            </h2>
            <div className="h-0.5 w-20 bg-[#D4B26F] mt-6 mx-auto" />
          </div>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8 justify-items-center">
            {coreTech.map((tech, idx) => {
              const LogoSvg = tech.logo;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (idx % 6) * 0.05 }}
                  className="w-full flex flex-col items-center justify-center p-6 rounded-2xl bg-[#121212] border border-white/5 hover:border-[#D4B26F]/30 hover:shadow-lg transition-all duration-300 group cursor-default"
                >
                  <div className="text-neutral-400 group-hover:text-[#D4B26F] transition-colors duration-300">
                    <LogoSvg />
                  </div>
                  <span className="mt-4 text-xs font-bold text-neutral-400 group-hover:text-white transition-colors duration-300 tracking-wider">
                    {tech.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE OUR TECHNOLOGY SECTION */}
      <section className="py-24 md:py-36 px-6 relative bg-[#0D0D0D] border-b border-white/[0.03]">
        <div className="container-tight max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side: Text List */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="space-y-10"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4B26F] block mb-3">Value Architecture</span>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-0">
                  Why Choose Our Technology
                </h2>
                <div className="h-0.5 w-20 bg-[#D4B26F] mt-6" />
              </div>

              {/* List */}
              <div className="space-y-8">
                {valueProps.map((prop, idx) => (
                  <div key={prop.title} className="flex gap-4 items-start group">
                    <div className="h-6 w-6 rounded-full bg-[#D4B26F]/10 border border-[#D4B26F]/35 flex items-center justify-center shrink-0 mt-1 text-[#D4B26F] group-hover:bg-[#D4B26F] group-hover:text-black transition-all duration-300">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#D4B26F] transition-colors">
                        {prop.title}
                      </h3>
                      <p className="text-sm text-neutral-400 leading-relaxed">
                        {prop.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Side: High-fidelity CSS Architecture Blueprint */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-[500px] mx-auto aspect-square bg-[#121212]/50 border border-white/5 rounded-3xl p-6 overflow-hidden flex flex-col justify-between"
            >
              {/* Architecture Blueprint UI */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

              {/* Header mockup */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5 relative z-10">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                </div>
                <div className="text-[10px] font-mono text-neutral-500 tracking-wider">SECURE_INFRA_blueprint.yaml</div>
              </div>

              {/* Layout Blueprint Nodes */}
              <div className="flex-1 flex flex-col justify-center items-center relative gap-4 py-8 z-10">
                {/* Cloud Node */}
                <div className="w-[85%] bg-[#1c1c1c] border border-white/10 hover:border-[#D4B26F]/40 rounded-xl p-3 flex items-center justify-between transition-colors shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#D4B26F]/10 flex items-center justify-center text-[#D4B26F]">
                      <Cloud className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white">API Gateway Layer</div>
                      <div className="text-[9px] font-mono text-neutral-500">Route: edgeserver.twelvelords.co.uk</div>
                    </div>
                  </div>
                  <span className="text-[8px] bg-green-500/10 text-green-400 font-mono px-1.5 py-0.5 rounded border border-green-500/20">Active</span>
                </div>

                {/* Connective Line */}
                <div className="w-0.5 h-4 bg-dashed border-l border-[#D4B26F]/20" />

                {/* Server Node */}
                <div className="w-[85%] bg-[#1c1c1c] border border-white/10 hover:border-[#D4B26F]/40 rounded-xl p-3 flex items-center justify-between transition-colors shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#D4B26F]/10 flex items-center justify-center text-[#D4B26F]">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white">Compute Nodes (Kubernetes)</div>
                      <div className="text-[9px] font-mono text-neutral-500">Autoscaling replica capacity</div>
                    </div>
                  </div>
                  <span className="text-[8px] bg-[#D4B26F]/10 text-[#D4B26F] font-mono px-1.5 py-0.5 rounded border border-[#D4B26F]/20">99.98% SLA</span>
                </div>

                {/* Connective Line */}
                <div className="w-0.5 h-4 bg-dashed border-l border-[#D4B26F]/20" />

                {/* Database Node */}
                <div className="w-[85%] bg-[#1c1c1c] border border-white/10 hover:border-[#D4B26F]/40 rounded-xl p-3 flex items-center justify-between transition-colors shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#D4B26F]/10 flex items-center justify-center text-[#D4B26F]">
                      <Database className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white">Encrypted SQL Nodes (PostgreSQL)</div>
                      <div className="text-[9px] font-mono text-neutral-500">Continuous sync replication</div>
                    </div>
                  </div>
                  <span className="text-[8px] bg-blue-500/10 text-blue-400 font-mono px-1.5 py-0.5 rounded border border-blue-500/20">Encrypted</span>
                </div>
              </div>

              {/* Footer Mockup */}
              <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[9px] font-mono text-neutral-500 relative z-10">
                <div>AWS US-EAST-1 REGION</div>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                  <span>SECURE CONNECTED</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 6. INNOVATION SECTION */}
      <section className="py-24 md:py-36 px-6 relative overflow-hidden border-b border-white/[0.03] text-center">
        {/* Soft Gold Spotlight glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,178,111,0.04)_0%,transparent_60%)] pointer-events-none -z-5" />

        <div className="container-tight max-w-[800px] mx-auto relative z-10 space-y-8">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4B26F] block">Innovation Labs</span>
          
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white uppercase leading-tight">
            Future-Ready Technology Solutions
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg text-neutral-400 leading-relaxed max-w-2xl mx-auto">
            We combine modern engineering practices, AI-powered development, cloud-native architecture, and scalable systems to deliver exceptional digital experiences.
          </p>

          <div className="pt-4">
            <Link href="/contact">
              <span className="inline-block px-10 py-4 bg-white text-black hover:bg-[#D4B26F] hover:text-black rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-md">
                Get Started
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-24 md:py-36 px-6 relative bg-[#0D0D0D] border-b border-white/[0.03]">
        <div className="container-tight max-w-[800px] mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4B26F] block mb-3">FAQ</span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-0">
              Questions & Answers
            </h2>
            <div className="h-0.5 w-20 bg-[#D4B26F] mt-6 mx-auto" />
          </div>

          {/* Accordion Layout */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFAQ === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#121212] border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-0 group"
                  >
                    <span className="text-sm sm:text-base md:text-lg font-bold text-white group-hover:text-[#D4B26F] transition-colors pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#D4B26F]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 text-xs sm:text-sm md:text-base text-neutral-400 leading-relaxed border-t border-white/5 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION */}
      <section className="py-24 md:py-36 px-6 relative text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,178,111,0.05)_0%,transparent_60%)] pointer-events-none -z-5" />

        <div className="container-tight max-w-[800px] mx-auto relative z-10 space-y-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white uppercase mb-0">
            Ready to Build Something Exceptional?
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg text-neutral-400 leading-relaxed max-w-xl mx-auto pt-2">
            Let's discuss your next technology project and create a scalable solution together.
          </p>

          <div className="pt-6">
            <Link href="/contact">
              <span className="inline-block px-10 py-5 bg-[#D4B26F] text-black hover:bg-white transition-all duration-300 rounded-full font-bold text-sm tracking-wider uppercase hover:scale-[1.03] active:scale-95 shadow-lg">
                Contact Us
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
