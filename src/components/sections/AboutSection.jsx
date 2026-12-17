import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight, MapPin } from "lucide-react";
import { clubInfo } from "../../data/clubInfo";

const HIGHLIGHTS = [
  "Practical engineering & hardware bring-up",
  "Electronics fundamentals & PCB design",
  "Embedded programming (ESP32, AVR, ARM)",
  "IoT sensor telemetry & cloud networks",
  "Robotics & electromechanical fabrication",
  "Collaborative peer learning & experimentation",
];

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-wb-line bg-transparent scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Constructa-inspired High-Contrast Dark Spotlight Card (#12161C) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[24px] bg-wb-dark text-white p-7 sm:p-12 ring-1 ring-white/10 shadow-wb-panel"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-white text-wb-ink font-key text-[11px] font-bold">
                  EST. {clubInfo.foundedYear}
                </span>
                <span className="font-key text-xs text-white/60">
                  01 / ABOUT CIRCUITRON · RVSCET JAMSHEDPUR
                </span>
              </div>

              <h2
                className="font-brand font-bold text-white tracking-[-0.04em] leading-[1.02]"
                style={{ fontSize: "clamp(32px, 3.8vw, 52px)" }}
              >
                Curiosity powers us. <br />
                Innovation drives us.
              </h2>

              <div className="space-y-3 text-[15px] text-white/75 leading-relaxed max-w-2xl">
                <p className="text-[17px] font-semibold text-white">
                  Circuitron is the Electronics and IoT Club of R.V.S. College
                  of Engineering and Technology, Jamshedpur.
                </p>
                <p>
                  Inside our Department of ECE &amp; EEE hardware laboratory,
                  students across branches design circuits, write bare-metal
                  firmware, wire sensor networks, and build functioning robotic
                  systems.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-wb-orange shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link to="/about" className="wb-btn wb-btn-primary text-xs py-2.5 px-5">
                  <span>Explore Club Story &amp; Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/domains"
                  className="font-ui text-sm font-semibold text-white/85 hover:text-wb-orange transition-colors"
                >
                  View 5 Technical Domains →
                </Link>
              </div>
            </div>

            {/* Right Identity & Lab Photography */}
            <div className="lg:col-span-5">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src="/circuitron-logo-white.svg"
                      alt="Circuitron Official Logo"
                      className="h-9 sm:h-10 w-auto object-contain"
                    />
                    <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src="/assets/rvscet-logo.webp"
                        alt="RVSCET Official Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <span className="font-key text-[11px] text-white/70">
                    DEPT. OF ECE &amp; EEE
                  </span>
                </div>

                <div className="h-60 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center p-2 overflow-hidden">
                  <img
                    src="/assets/gallery/IMG-20251024-WA0003.webp"
                    alt="Students prototyping electronics in the Circuitron Lab at RVSCET"
                    loading="lazy"
                    className="max-h-full max-w-full object-contain rounded-lg"
                  />
                </div>

                <div className="flex items-start gap-2 font-key text-xs text-white/70">
                  <MapPin className="w-4 h-4 text-wb-orange shrink-0 mt-0.5" />
                  <span>
                    {clubInfo.address.campus}, {clubInfo.address.street},{" "}
                    {clubInfo.address.city}, {clubInfo.address.state}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
