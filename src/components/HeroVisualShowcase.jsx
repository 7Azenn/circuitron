import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const SHOWCASE_SLIDES = [
  {
    id: "smart-agro-rover",
    title: "Autonomous Agro-Rover",
    subtitle: "Solar-powered soil telemetry & GPS field navigation",
    tag: "Autonomous IoT",
    image: "/assets/gallery/smart-agro-rover-demonstration.webp",
    glow: "#00d4ff",
  },
  {
    id: "smart-helmet-safety",
    title: "IoT Smart Safety Helmet",
    subtitle: "Real-time crash impact SOS & wireless ignition interlock",
    tag: "Embedded Safety",
    image: "/assets/gallery/smart-helmet-iot-safety-presentation.webp",
    glow: "#38bdf8",
  },
  {
    id: "all-terrain-robo-racer",
    title: "All-Terrain Combat Racer",
    subtitle: "High-torque planetary drive built for extreme arenas",
    tag: "Robotics",
    image: "/assets/gallery/all-terrain-robo-race-championship.webp",
    glow: "#a855f7",
  },
  {
    id: "eco-clean-energy-model",
    title: "Eco Clean-Energy Grid",
    subtitle: "Hybrid solar-tracking microgrid & live power telemetry",
    tag: "Clean Energy",
    image: "/assets/gallery/eco-power-plant-clean-energy-model.webp",
    glow: "#10b981",
  },
];

export default function HeroVisualShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeSlide = SHOWCASE_SLIDES[activeIdx];

  // Subtle 3D Spatial Mouse Tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  };

  return (
    <div
      className="relative py-2 sm:py-4 select-none"
      style={{ perspective: "1200px" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic Ambient Color Aura matching Active Build */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeSlide.glow }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none absolute -inset-4 rounded-full opacity-15 blur-[90px]"
      />

      {/* Subtle Layered Spatial Glass Card Behind */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-4 -rotate-2 rounded-[28px] bg-gradient-to-br from-[#00d4ff]/10 via-[#07142b]/40 to-indigo-500/10 border border-white/[0.06] pointer-events-none"
      />

      {/* Primary 3D Tilt Spatial Frame */}
      <motion.div
        style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
        className="relative rounded-[28px] overflow-hidden bg-[#050d1e]/90 backdrop-blur-2xl border border-white/[0.12] shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(0,212,255,0.12)] group"
      >
        {/* Top Minimalist Story Progress Bars */}
        <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center gap-2">
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            const isCompleted = idx < activeIdx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`View ${slide.title}`}
                className="flex-1 h-1.5 rounded-full bg-white/[0.08] overflow-hidden cursor-pointer py-0.5 -my-0.5 group/bar"
              >
                <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
                  {isActive ? (
                    <motion.div
                      key={`${activeIdx}-${isPaused ? "p" : "r"}`}
                      initial={{ width: "0%" }}
                      animate={{ width: isPaused ? "35%" : "100%" }}
                      transition={{ duration: 4.5, ease: "linear" }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: activeSlide.glow,
                        boxShadow: `0 0 10px ${activeSlide.glow}`,
                      }}
                    />
                  ) : (
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: isCompleted ? "100%" : "0%",
                        backgroundColor: isCompleted ? "rgba(255,255,255,0.45)" : "transparent",
                      }}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Visual Display Canvas (Full Uncropped Hardware Frame) */}
        <div className="relative h-[280px] xs:h-[320px] sm:h-[380px] md:h-[410px] mx-3 sm:mx-4 rounded-2xl overflow-hidden bg-[#030713] border border-white/[0.07] flex items-center justify-center p-3 sm:p-4">
          {/* Subtle Ambient Blur + Crisp Foreground Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
            >
              <img
                src={activeSlide.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-25 scale-110 pointer-events-none"
              />
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-xl drop-shadow-[0_18px_45px_rgba(0,0,0,0.85)] group-hover:scale-[1.015] transition-transform duration-500"
              />
            </motion.div>
          </AnimatePresence>

          {/* Minimal Floating Corner Pill (Top-Left) */}
          <div className="absolute top-3 left-3 z-20">
            <span
              className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#040a18]/85 backdrop-blur-md border border-white/15 text-white flex items-center gap-1.5 shadow-lg"
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: activeSlide.glow }}
              />
              <span>{activeSlide.tag}</span>
            </span>
          </div>

          {/* Minimal Animated Waveform Pill (Top-Right) */}
          <div
            aria-hidden="true"
            className="absolute top-3 right-3 z-20 px-2.5 py-1.5 rounded-full bg-[#040a18]/85 backdrop-blur-md border border-white/15 flex items-center gap-1.5 shadow-lg"
          >
            <svg viewBox="0 0 36 14" className="w-7 h-3 overflow-visible">
              <motion.path
                d="M1,7 Q5,1 9,7 T17,7 T25,7 T35,7"
                fill="none"
                stroke={activeSlide.glow}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="8 3"
                animate={{ strokeDashoffset: [0, -22] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </svg>
            <span className="text-[10px] font-mono text-white/75 font-semibold">LAB</span>
          </div>

          {/* Minimal Hover Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous showcase"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#040a18]/80 hover:bg-[#00d4ff] text-white hover:text-[#030914] border border-white/15 backdrop-blur-md opacity-85 sm:opacity-0 group-hover:opacity-100 transition-all shadow-lg"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next showcase"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#040a18]/80 hover:bg-[#00d4ff] text-white hover:text-[#030914] border border-white/15 backdrop-blur-md opacity-85 sm:opacity-0 group-hover:opacity-100 transition-all shadow-lg"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Clean Sleek Footer Caption Strip (Below Image, Zero Clutter) */}
        <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="min-w-0"
            >
              <h3 className="font-display font-bold text-base sm:text-xl text-white truncate">
                {activeSlide.title}
              </h3>
              <p className="text-xs sm:text-sm text-steel-light truncate">
                {activeSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          <Link
            to={`/projects#${activeSlide.id}`}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-[#00d4ff] text-white hover:text-[#030914] border border-white/15 hover:border-[#00d4ff] font-display font-semibold text-xs transition-all"
          >
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
