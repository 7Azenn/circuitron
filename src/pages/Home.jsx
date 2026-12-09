import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Cpu,
  Wifi,
  Radio,
  Bot,
  FlaskConical,
  CheckCircle2,
  Calendar,
  ChevronRight,
  ExternalLink,
  Layers,
  Terminal,
} from "lucide-react";
import { clubInfo } from "../data/clubInfo";
import { technicalDomains } from "../data/domains";
import { projects } from "../data/projects";
import { completedActivities, upcomingActivities, featuredWorkshop } from "../data/activities";
import { galleryItems } from "../data/gallery";
import { facultyAdvisors, executiveTeam } from "../data/team";
import LightboxModal from "../components/LightboxModal";
import HeroVisualShowcase from "../components/HeroVisualShowcase";
import SiliconArsenal from "../components/SiliconArsenal";
import TelemetryMarquee from "../components/TelemetryMarquee";
import WorkshopNoticeBanner from "../components/WorkshopNoticeBanner";
import SpotlightCard from "../components/SpotlightCard";

const HERO_WORDS = [
  "Hardware.",
  "Autonomous Rovers.",
  "Combat Battlebots.",
  "IoT Sensor Networks.",
  "Custom Silicon PCBs.",
];

const MOBILE_HERO_WORDS = [
  "Hardware.",
  "Robotics.",
  "Smart IoT.",
  "Custom PCBs.",
];

export default function Home() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const featuredProjects = projects.slice(0, 4);
  const featuredGallery = galleryItems.slice(0, 6);

  const domainIcons = {
    "embedded-systems": Cpu,
    iot: Wifi,
    "electronics-design": Radio,
    "robotics-automation": Bot,
    "research-innovation": FlaskConical,
  };

  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1];

  const openLightbox = (photo, index) => {
    setSelectedPhoto(photo);
    setCurrentPhotoIdx(index);
  };

  return (
    <div className="text-offwhite min-h-screen relative z-10">
      {/* =========================================================================
          SECTION A — HERO: THE HARDWARE FRONTIER
          ========================================================================= */}
      <section className="relative min-h-[calc(100svh-3rem)] sm:min-h-[88vh] flex items-center pt-24 pb-10 sm:pt-24 sm:pb-14 overflow-hidden bg-radial-hero">
        {/* Atmospheric Cyber Aura Orbs */}
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#00d4ff]/10 blur-[140px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-indigo-500/10 blur-[130px] pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Mission, Kinetic Headline & Impact Telemetry (5 cols) */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              {/* Lab Live Status Pill */}
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08, ease: easeCurve }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#06152b]/90 border border-[#00d4ff]/35 text-[11px] sm:text-xs font-mono text-cyan backdrop-blur-md shadow-[0_0_20px_rgba(0,212,255,0.18)]"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d4ff] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00d4ff]" />
                </span>
                <span className="text-white font-semibold">RVSCET JAMSHEDPUR</span>
                <span className="text-white/30">•</span>
                <span className="text-[#00d4ff] font-bold uppercase tracking-wider">
                  HARDWARE SOCIETY
                </span>
              </motion.div>

              {/* Urgent Live Notice Pill: 5-Day Advanced IoT Workshop */}
              <motion.a
                href="#iot-workshop-notice"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: easeCurve }}
                className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-[#00d4ff]/15 to-[#06152b]/90 border border-emerald-400/40 hover:border-[#00d4ff] transition-all group shadow-[0_0_20px_rgba(16,185,129,0.18)]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-[#030914] font-mono text-[9px] font-extrabold uppercase shrink-0">
                    NOTICE
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-white truncate">
                    <strong className="text-emerald-300">5-Day IoT Workshop</strong> • 10–16 Dec 2026
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#00d4ff] font-bold flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>Register</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </motion.a>

              {/* Kinetic Editorial Headline */}
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: easeCurve }}
                className="space-y-2"
              >
                {/* Mobile Headline */}
                <h1 className="sm:hidden text-[2.25rem] leading-[1.06] font-display font-extrabold text-white tracking-tight">
                  Where Curiosity <br />
                  Becomes{" "}
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={MOBILE_HERO_WORDS[wordIdx % MOBILE_HERO_WORDS.length]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="text-gradient-electric inline-block"
                    >
                      {MOBILE_HERO_WORDS[wordIdx % MOBILE_HERO_WORDS.length]}
                    </motion.span>
                  </AnimatePresence>
                </h1>

                {/* Desktop Headline */}
                <h1 className="hidden sm:block text-4xl lg:text-[3.25rem] xl:text-[3.75rem] font-display font-extrabold text-white tracking-tight leading-[1.04]">
                  Where Curiosity <br />
                  Becomes <br />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={HERO_WORDS[wordIdx]}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.28 }}
                      className="text-gradient-electric inline-block drop-shadow-[0_0_28px_rgba(0,212,255,0.3)]"
                    >
                      {HERO_WORDS[wordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </h1>
              </motion.div>

              {/* Tagline / Narrative */}
              <p className="sm:hidden text-sm text-steel-light font-sans leading-relaxed">
                RVSCET&apos;s student-led Robotics, Embedded Firmware &amp; Custom PCB Laboratory.
              </p>

              <motion.p
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26, ease: easeCurve }}
                className="hidden sm:block text-base sm:text-lg text-steel-light font-sans leading-relaxed"
              >
                Circuitron is the premier student-led electronics, robotics, and embedded systems laboratory at R.V.S. College of Engineering &amp; Technology. We turn curious minds into builders through bare-metal firmware, custom PCBs, and autonomous IoT hardware.
              </motion.p>

              {/* Cyber Quote Strip (Desktop) */}
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.34, ease: easeCurve }}
                className="hidden sm:flex items-center gap-3 border-l-2 border-[#00d4ff] bg-[#00d4ff]/[0.05] pl-4 pr-3 py-2.5 rounded-r-xl border-y border-r border-white/[0.06] text-xs font-mono text-steel-light"
              >
                <Terminal className="w-4 h-4 text-[#00d4ff] shrink-0" />
                <span>&ldquo;{clubInfo.statement}&rdquo;</span>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.4, ease: easeCurve }}
                className="grid grid-cols-2 sm:flex items-center gap-3 pt-1"
              >
                <Link
                  to="/projects"
                  className="btn-glow-cyan text-xs sm:text-sm py-3 px-4 sm:px-6"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  to="/join"
                  className="btn-glass text-xs sm:text-sm py-3 px-4 sm:px-5"
                >
                  <span>Join Club</span>
                  <ChevronRight className="w-4 h-4 text-[#00d4ff] shrink-0" />
                </Link>
              </motion.div>

              {/* Impact Telemetry Strip */}
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.48, ease: easeCurve }}
                className="pt-4 border-t border-white/[0.08] grid grid-cols-4 gap-2 sm:gap-3"
              >
                {[
                  { value: "500+", label: "Mentored", cyan: true },
                  { value: "18+", label: "Prototypes", cyan: false },
                  { value: "5", label: "Domains", cyan: true },
                  { value: "2018", label: "Founded", cyan: false },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-2.5 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-[#00d4ff]/35 transition-colors backdrop-blur-sm text-center sm:text-left"
                  >
                    <span
                      className={`font-display font-extrabold text-lg sm:text-2xl block tabular-nums ${
                        stat.cyan ? "text-[#00d4ff]" : "text-white"
                      }`}
                    >
                      {stat.value}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-mono text-steel-light uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Interactive Spatial Visual Showcase */}
            <motion.div
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.99,
                y: shouldReduceMotion ? 0 : 8,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: easeCurve }}
              className="lg:col-span-7 relative"
            >
              <HeroVisualShowcase />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kinetic Telemetry Ribbon */}
      <TelemetryMarquee />

      {/* =========================================================================
          FEATURED ANNOUNCEMENT — 5-DAY WORKSHOP ON ADVANCED IoT (10–16 DEC 2026)
          ========================================================================= */}
      <WorkshopNoticeBanner />

      {/* =========================================================================
          SECTION 01 — BENTO LAB ARCHITECTURE & TEST BENCH DOCK
          ========================================================================= */}
      <section className="py-16 sm:py-28 border-b border-white/[0.08] relative bg-gradient-to-b from-transparent via-cyan/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Bento: Real Lab Photo Showcase + Dual Metrics */}
            <div className="lg:col-span-5 space-y-4">
              <SpotlightCard className="rounded-3xl p-3">
                <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 bg-[#030712] flex items-center justify-center p-3">
                  <img
                    src="/assets/gallery/IMG-20251024-WA0003.webp"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-25 scale-110 pointer-events-none"
                  />
                  <img
                    src="/assets/gallery/IMG-20251024-WA0003.webp"
                    alt="Students working on breadboards and embedded circuits in the Circuitron Lab"
                    className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-xl drop-shadow-xl"
                  />
                </div>
                <div className="mt-2.5 px-3 py-2 bg-[#040a17] rounded-xl border border-cyan/20 text-xs font-mono flex justify-between items-center">
                  <span className="text-white font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    CIRCUITRON LAB ROOM 304
                  </span>
                  <span className="text-cyan font-bold">RVSCET</span>
                </div>
              </SpotlightCard>

              <div className="grid grid-cols-2 gap-3">
                <SpotlightCard className="p-4 rounded-2xl">
                  <span className="font-mono text-steel-light text-[10px] uppercase block">
                    ESTABLISHED
                  </span>
                  <span className="font-display font-extrabold text-white text-xl mt-0.5 block">
                    2018
                  </span>
                  <p className="text-steel-light text-[11px] mt-1">
                    Continuous student innovation at RVSCET.
                  </p>
                </SpotlightCard>
                <SpotlightCard className="p-4 rounded-2xl border-cyan/25">
                  <span className="font-mono text-steel-light text-[10px] uppercase block">
                    COLLABORATION
                  </span>
                  <span className="font-display font-extrabold text-cyan text-xl mt-0.5 block">
                    Inter-Dept
                  </span>
                  <p className="text-steel-light text-[11px] mt-1">
                    Uniting ECE, EEE, CSE &amp; Mechanical.
                  </p>
                </SpotlightCard>
              </div>
            </div>

            {/* Right: Editorial Narrative & Bento Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-xs text-cyan uppercase tracking-wider block font-semibold">
                  // 01 — THE COMMUNITY &amp; PHILOSOPHY
                </span>
                <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                  Engineering Beyond{" "}
                  <span className="text-gradient-electric">The Classroom.</span>
                </h2>
              </div>

              <div className="space-y-4 text-steel-light text-sm sm:text-base leading-relaxed">
                <p>
                  Circuitron was founded in 2018 at R.V.S. College of Engineering and Technology with a singular mission: to bridge the chasm between textbook circuit theory and real-world physical hardware.
                </p>
                <p>
                  Operating as an open, student-driven laboratory, members design KiCad schematics, probe SPI/I2C signals on 100MHz oscilloscopes, solder custom PCBs, and deploy autonomous field robots.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                {[
                  {
                    title: "Hands-On First",
                    desc: "Every member builds and tests physical hardware from day one.",
                  },
                  {
                    title: "Cross-Branch",
                    desc: "Hardware, embedded C, mechanical fabrication, and cloud telemetry.",
                  },
                  {
                    title: "Field Validated",
                    desc: "Autonomous rovers & grids tested outdoors, not just simulated.",
                  },
                ].map((pillar) => (
                  <SpotlightCard key={pillar.title} className="p-4 rounded-2xl space-y-1.5">
                    <div className="flex items-center gap-2 text-white font-display font-bold text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#00d4ff] shrink-0" />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="text-xs text-steel-light leading-relaxed">{pillar.desc}</p>
                  </SpotlightCard>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-display text-cyan hover:text-white transition-colors font-semibold group"
                >
                  <span>Read our full origin &amp; philosophy</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02 — THE SILICON ARSENAL & IC DIE INSPECTOR
          ========================================================================= */}
      <SiliconArsenal />

      {/* =========================================================================
          SECTION 03 — TECHNICAL DOMAINS & INTERACTIVE BLUEPRINT CONSOLE
          ========================================================================= */}
      <section className="py-16 sm:py-28 border-b border-white/[0.08] relative bg-radial-section backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs text-cyan uppercase tracking-wider block font-semibold">
                // 03 — TECHNICAL PILLARS &amp; CURRICULUM
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                Our 5 Engineering Domains
              </h2>
              <p className="text-sm sm:text-base text-steel-light leading-relaxed">
                Circuitron&apos;s curriculum spans five specialized hardware &amp; software disciplines. Select any domain to inspect silicon cores and lab tracks.
              </p>
            </div>

            <Link to="/domains" className="btn-glass self-start md:self-auto shrink-0">
              <span>View All Domains Curriculum</span>
              <ArrowRight className="w-4 h-4 text-cyan" />
            </Link>
          </div>

          {/* Domain Pill Tab Switcher with shared layoutId highlight */}
          <div className="pt-8 pb-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {technicalDomains.map((dom, idx) => {
              const IconComp = domainIcons[dom.id] || Cpu;
              const isSelected = activeDomainIdx === idx;
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setActiveDomainIdx(idx)}
                  className={`relative px-4 py-2.5 text-xs font-mono transition-colors flex items-center gap-2 rounded-full whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? "text-[#030914] font-bold"
                      : "bg-white/[0.04] text-steel-light hover:text-white border border-white/10"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="homeDomainPill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#00d4ff] shadow-[0_0_18px_rgba(0,212,255,0.55)]"
                    />
                  )}
                  <IconComp
                    className={`relative z-10 w-3.5 h-3.5 ${
                      isSelected ? "text-[#030914]" : "text-cyan"
                    }`}
                  />
                  <span className="relative z-10">
                    {dom.code} // {dom.shortName}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Domain Blueprint Console Card */}
          {(() => {
            const currentDomain = technicalDomains[activeDomainIdx];
            const DomainIcon = domainIcons[currentDomain.id] || Cpu;
            return (
              <motion.div
                key={currentDomain.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: easeCurve }}
                className="glass-card-interactive rounded-3xl p-5 sm:p-8 border border-cyan/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left 6 cols: Title, Overview & Uncropped Photo */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 bg-cyan rounded-full animate-pulse" />
                        <span className="font-mono text-xs text-cyan font-bold tracking-wider">
                          ACTIVE DOMAIN // {currentDomain.code}
                        </span>
                      </div>
                      <span className="px-3 py-1 font-mono text-[10px] rounded-full bg-cyan/15 border border-cyan/30 text-cyan font-semibold">
                        {currentDomain.badge}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white flex items-center gap-3">
                        <DomainIcon className="w-7 h-7 text-cyan shrink-0" />
                        <span>{currentDomain.title}</span>
                      </h3>
                      <p className="font-mono text-xs text-steel-light">
                        {currentDomain.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-steel-light leading-relaxed">
                      {currentDomain.description}
                    </p>

                    <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#030712]">
                      <div className="relative h-60 sm:h-72 flex items-center justify-center p-2">
                        <img
                          src={currentDomain.image}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-25 scale-110 pointer-events-none"
                        />
                        <img
                          src={currentDomain.image}
                          alt={currentDomain.title}
                          className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-lg drop-shadow-lg"
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono text-white bg-[#050816] px-4 py-2 border-t border-white/[0.08]">
                        <span className="text-cyan font-semibold">
                          {currentDomain.shortName} Prototype Lab
                        </span>
                        <span className="text-steel-light">RVSCET</span>
                      </div>
                    </div>
                  </div>

                  {/* Right 6 cols: Hardware Chip Stack & Syllabus */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-steel-light uppercase tracking-wider flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-cyan" />
                          <span className="text-white font-medium">
                            SILICON &amp; HARDWARE ARCHITECTURES
                          </span>
                        </span>
                        <span className="text-cyan font-bold">
                          {currentDomain.technologies.length} TECH CORES
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {currentDomain.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 text-xs font-mono rounded-full bg-white/[0.04] border border-cyan/30 text-white hover:border-cyan hover:bg-cyan/10 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                      <span className="text-xs font-mono text-steel-light uppercase tracking-wider block font-medium">
                        LABORATORY TOPICS &amp; COMPETENCIES:
                      </span>
                      <div className="space-y-2.5">
                        {currentDomain.topics.map((topic, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2.5 text-xs text-steel-light"
                          >
                            <CheckCircle2 className="w-4 h-4 text-cyan shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                      <Link
                        to={`/domains#${currentDomain.id}`}
                        className="btn-glow-cyan text-xs py-2.5 px-5"
                      >
                        <span>Open Domain Curriculum</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      <Link to="/join" className="btn-glass text-xs py-2.5 px-5">
                        <span>Join This Domain</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* Quick Domain Grid below */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 pt-6">
            {technicalDomains.map((dom, idx) => {
              const IconComp = domainIcons[dom.id] || Cpu;
              const isSelected = activeDomainIdx === idx;
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setActiveDomainIdx(idx)}
                  className={`text-left p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? "bg-gradient-to-br from-cyan/20 to-navy/40 border-cyan shadow-[0_0_15px_rgba(0,212,255,0.28)]"
                      : "glass-card border-white/10 hover:border-cyan/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono mb-2">
                    <span className="text-cyan font-bold">{dom.code}</span>
                    <IconComp className="w-3.5 h-3.5 text-steel-light" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-white">
                    {dom.title}
                  </h4>
                  <p className="text-[11px] text-steel-light mt-1 line-clamp-1">
                    {dom.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 04 — FEATURED HARDWARE PROJECTS (SPOTLIGHT BENTO)
          ========================================================================= */}
      <section className="py-16 sm:py-28 border-b border-white/[0.08] relative bg-gradient-to-b from-transparent via-cyan/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs text-cyan uppercase tracking-wider block font-semibold">
                // 04 — HARDWARE IN ACTION
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                Featured Engineering Projects
              </h2>
              <p className="text-sm sm:text-base text-steel-light leading-relaxed">
                Real working prototypes engineered, wired, and fabricated by Circuitron members. Every build represents documented hardware and tested firmware.
              </p>
            </div>

            <Link to="/projects" className="btn-glow-cyan self-start md:self-auto shrink-0">
              <span>Explore All Projects ({projects.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-10">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : (idx % 2) * 0.08,
                  ease: easeCurve,
                }}
              >
                <SpotlightCard className="rounded-3xl h-full">
                  {/* Top Metadata Strip (Above Image so Subject is 100% Unobstructed) */}
                  <div className="px-4 py-2.5 bg-[#040a17] border-b border-white/[0.07] flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="inline-flex items-center gap-1.5 text-cyan font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                      {project.status.toUpperCase()}
                    </span>
                    <div className="flex items-center gap-2 text-steel-light">
                      <span className="text-white/80 font-semibold">{project.domain}</span>
                      <span className="px-2 py-0.5 rounded bg-white/[0.06] text-white">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Real Project Image Stage (100% Full Aspect Visibility) */}
                  <div className="relative h-60 sm:h-72 bg-[#030712] overflow-hidden border-b border-white/[0.08] flex items-center justify-center p-3">
                    <img
                      src={project.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-20 scale-110 pointer-events-none"
                    />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-xl drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)] group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>

                  {/* Project Details */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-cyan transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-steel-light leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {project.highlights && (
                        <div className="space-y-1.5 pt-1">
                          {project.highlights.slice(0, 2).map((hl, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 text-xs text-steel-light font-mono"
                            >
                              <span className="text-cyan font-bold">›</span>
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="pt-2">
                        <span className="font-mono text-[10px] text-steel-light uppercase tracking-wider block mb-1.5">
                          HARDWARE &amp; FIRMWARE STACK:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-cyan/10 border border-cyan/30 text-cyan"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                      <span className="font-mono text-steel-light text-[11px]">
                        {project.contributors[0]}
                      </span>
                      <Link
                        to={`/projects#${project.id}`}
                        className="font-display font-bold text-cyan hover:underline flex items-center gap-1.5"
                      >
                        <span>Project Specs</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05 — WORKSHOPS, CLINICS & PHOTOGRAPHIC ARCHIVE
          ========================================================================= */}
      <section
        id="events"
        className="py-16 sm:py-28 border-b border-white/[0.08] relative bg-radial-section backdrop-blur-[2px] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs text-cyan uppercase tracking-wider block font-semibold">
                // 05 — KNOWLEDGE &amp; ACTIVITIES
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                Workshops &amp; Activities
              </h2>
              <p className="text-sm sm:text-base text-steel-light leading-relaxed">
                Active technical clinics, hands-on bootcamps, and robotics trials conducted by Circuitron at RVSCET.
              </p>
            </div>

            <Link to="/activities" className="btn-glass self-start md:self-auto shrink-0">
              <span>View Full Activity Log</span>
              <ArrowRight className="w-4 h-4 text-cyan" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10">
            {/* Completed Activities (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between pb-2 text-xs font-mono text-steel-light border-b border-white/[0.08]">
                <span>RECENT COMPLETED SESSIONS</span>
                <span className="text-cyan font-bold">VERIFIED ARCHIVE</span>
              </div>

              <div className="space-y-4">
                {completedActivities.slice(0, 3).map((act) => (
                  <SpotlightCard
                    key={act.id}
                    className="p-4 sm:p-5 rounded-2xl"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                      <div className="relative w-full sm:w-44 h-48 sm:h-32 shrink-0 rounded-xl overflow-hidden bg-[#030712] border border-cyan/20 flex items-center justify-center p-1.5">
                        <img
                          src={act.image}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-xl opacity-25 scale-110 pointer-events-none"
                        />
                        <img
                          src={act.image}
                          alt={act.title}
                          className="relative z-10 max-h-full max-w-full object-contain rounded-lg"
                        />
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-cyan/15 border border-cyan/30 text-cyan font-bold">
                            {act.badge}
                          </span>
                          <span className="text-xs font-mono text-steel-light">
                            {act.date} • {act.venue}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-lg text-white">
                          {act.title}
                        </h3>

                        <p className="text-xs text-steel-light leading-relaxed">
                          {act.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            {/* Lab Schedule & Clinics (4 cols) */}
            <div id="schedule" className="lg:col-span-4 space-y-4 scroll-mt-28">
              <div className="flex items-center justify-between pb-2 text-xs font-mono text-steel-light border-b border-white/[0.08]">
                <span>LAB SCHEDULE &amp; CLINICS</span>
                <span className="text-cyan font-bold">CURRENT</span>
              </div>

              <div className="space-y-4">
                {upcomingActivities.map((up) => (
                  <SpotlightCard
                    key={up.id}
                    className="p-5 rounded-2xl border-cyan/25"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-cyan/15 text-cyan border border-cyan/30 font-bold">
                          {up.badge}
                        </span>
                        <span className="font-mono text-[10px] text-steel-light">
                          {up.status}
                        </span>
                      </div>

                      <h4 className="font-display font-bold text-base text-white">
                        {up.title}
                      </h4>

                      <div className="space-y-1 text-xs font-mono text-steel-light">
                        <div className="flex items-center gap-2 text-white">
                          <Calendar className="w-3.5 h-3.5 text-cyan shrink-0" />
                          <span>{up.schedule}</span>
                        </div>
                        <p className="text-steel-light text-[11px] pt-1">{up.venue}</p>
                      </div>

                      <p className="text-xs text-steel-light leading-relaxed pt-1">
                        {up.description}
                      </p>

                      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2 text-[11px] font-mono text-cyan">
                        <span className="truncate">{up.eligibility}</span>
                        {up.registrationUrl && (
                          <a
                            href={up.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-300 hover:text-white font-bold shrink-0"
                          >
                            <span>Register</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06 — PHOTOGRAPHIC ARCHIVE
          ========================================================================= */}
      <section className="py-16 sm:py-28 border-b border-white/[0.08] relative bg-gradient-to-b from-transparent via-cyan/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs text-cyan uppercase tracking-wider block font-semibold">
                // 06 — VISUAL ARCHIVE
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                Photographic Archive
              </h2>
              <p className="text-sm sm:text-base text-steel-light leading-relaxed">
                Authentic documentation of workshops, robotics arenas, hardware prototypes, and student engineering ceremonies at RVSCET.
              </p>
            </div>

            <Link to="/gallery" className="btn-glass self-start md:self-auto shrink-0">
              <span>Explore Complete Gallery ({galleryItems.length})</span>
              <ArrowRight className="w-4 h-4 text-cyan" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
            {featuredGallery.map((item, index) => (
              <SpotlightCard
                key={item.id}
                onClick={() => openLightbox(item, index)}
                className="cursor-pointer rounded-2xl"
              >
                <div className="relative h-56 sm:h-64 bg-[#030712] overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-20 scale-110 pointer-events-none"
                  />
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-lg drop-shadow-md group-hover:scale-[1.02] transition-transform duration-500"
                  />

                  <span className="absolute top-3 left-3 z-20 px-3 py-1 text-[10px] font-mono rounded-full bg-[#050816]/90 border border-cyan/40 text-cyan backdrop-blur-md shadow-sm">
                    {item.category}
                  </span>
                </div>

                <div className="p-4 bg-[#060E1C]/90 border-t border-white/[0.06] space-y-1">
                  <h4 className="font-display font-bold text-sm text-white group-hover:text-cyan transition-colors truncate">
                    {item.title}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] font-mono text-steel-light">
                    <span>{item.date}</span>
                    <span className="text-cyan flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 07 — TEAM & FACULTY LEADERSHIP
          ========================================================================= */}
      <section className="py-16 sm:py-28 border-b border-white/[0.08] relative bg-radial-section backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs text-cyan uppercase tracking-wider block font-semibold">
                // 07 — PEOPLE &amp; GOVERNANCE
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                Faculty &amp; Executive Leadership
              </h2>
              <p className="text-sm sm:text-base text-steel-light leading-relaxed">
                Guided by senior faculty coordinators and driven by passionate student engineers at R.V.S. College of Engineering and Technology.
              </p>
            </div>

            <Link to="/team" className="btn-glass self-start md:self-auto shrink-0">
              <span>View Full Committee</span>
              <ArrowRight className="w-4 h-4 text-cyan" />
            </Link>
          </div>

          {/* Faculty Mentors */}
          <div className="pt-10">
            <span className="font-mono text-xs text-steel-light uppercase tracking-wider block mb-5 font-semibold">
              FACULTY PRINCIPAL INVESTIGATORS &amp; ADVISORS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {facultyAdvisors.map((fac) => (
                <SpotlightCard key={fac.id} className="p-6 rounded-2xl">
                  <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden bg-[#030712] border border-cyan/30 shadow-md">
                      <img
                        src={fac.image}
                        alt={fac.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="space-y-2 text-center sm:text-left flex-1">
                      <span className="px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-cyan/15 border border-cyan/30 text-cyan font-bold inline-block">
                        {fac.tier}
                      </span>
                      <h3 className="font-display font-bold text-lg text-white">
                        {fac.name}
                      </h3>
                      <p className="font-mono text-xs text-cyan font-medium">
                        {fac.role} • {fac.department}
                      </p>
                      <p className="text-xs text-steel-light leading-relaxed pt-1">
                        {fac.bio}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Executive Student Leads Preview */}
          <div className="pt-10">
            <span className="font-mono text-xs text-steel-light uppercase tracking-wider block mb-5 font-semibold">
              EXECUTIVE STUDENT LEADS
            </span>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {executiveTeam.map((lead) => (
                <SpotlightCard key={lead.id} className="rounded-2xl p-4 sm:p-5">
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="aspect-square rounded-xl overflow-hidden bg-[#030712] border border-white/10">
                        <img
                          src={lead.image}
                          alt={lead.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div>
                        <span className="font-mono text-[10px] text-cyan uppercase tracking-wider block font-bold">
                          {lead.role}
                        </span>
                        <h4 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-cyan transition-colors truncate">
                          {lead.name}
                        </h4>
                        <p className="font-mono text-[10px] sm:text-[11px] text-steel-light truncate">
                          {lead.department}
                        </p>
                      </div>

                      <p className="hidden sm:block text-xs text-steel-light leading-relaxed line-clamp-2">
                        {lead.bio}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono">
                      <span className="text-steel-light">CIRCUITRON</span>
                      <a
                        href={lead.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-steel-light hover:text-cyan flex items-center gap-1 transition-colors"
                        aria-label={`${lead.name} LinkedIn Profile`}
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 08 — ORBITAL CYBERNETIC CTA PORTAL
          ========================================================================= */}
      <section
        id="contact"
        className="py-16 sm:py-28 relative bg-gradient-to-b from-transparent via-[#061226]/80 to-transparent overflow-hidden scroll-mt-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="glass-card-interactive rounded-3xl p-8 sm:p-14 text-center space-y-6 border border-[#00d4ff]/40 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_50px_rgba(0,212,255,0.2)] relative overflow-hidden">
            {/* Orbital Decorative Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full border border-[#00d4ff]/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full border border-[#00d4ff]/20 border-dashed"
            />

            <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan/15 border border-cyan/40 text-xs font-mono text-cyan font-bold">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              <span>COMMUNITY INVITATION // LAB 304</span>
            </div>

            <h2 className="relative z-10 text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
              YOUR NEXT BUILD <br className="hidden sm:inline" />
              <span className="text-gradient-electric">STARTS HERE.</span>
            </h2>

            <p className="relative z-10 text-sm sm:text-lg text-steel-light font-sans max-w-2xl mx-auto leading-relaxed">
              Whether your curiosity lies in microcontrollers, sensor telemetry, autonomous rovers, or multi-layer PCB design, Circuitron gives you the bench, tools, and mentorship to build it for real.
            </p>

            <div className="relative z-10 pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link to="/join" className="btn-glow-cyan text-sm py-3 px-8">
                <span>Join Circuitron Today</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={`mailto:${clubInfo.contact.email}`}
                className="btn-glass text-sm py-3 px-8"
              >
                <span>Contact Lab Mentors</span>
                <ExternalLink className="w-4 h-4 text-cyan" />
              </a>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs font-mono text-steel-light">
              <span>OPEN TO ALL RVSCET ENGINEERING STUDENTS</span>
              <span className="hidden sm:inline">•</span>
              <span>NO PRIOR HARDWARE EXPERIENCE REQUIRED</span>
              <span className="hidden sm:inline">•</span>
              <span className="text-cyan font-bold">DEPT. OF ECE &amp; EEE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox for Gallery Preview */}
      {selectedPhoto && (
        <LightboxModal
          item={selectedPhoto}
          items={featuredGallery}
          currentIndex={currentPhotoIdx}
          onClose={() => setSelectedPhoto(null)}
          onPrev={() => {
            const nextIdx =
              (currentPhotoIdx - 1 + featuredGallery.length) % featuredGallery.length;
            setCurrentPhotoIdx(nextIdx);
            setSelectedPhoto(featuredGallery[nextIdx]);
          }}
          onNext={() => {
            const nextIdx = (currentPhotoIdx + 1) % featuredGallery.length;
            setCurrentPhotoIdx(nextIdx);
            setSelectedPhoto(featuredGallery[nextIdx]);
          }}
        />
      )}
    </div>
  );
}
