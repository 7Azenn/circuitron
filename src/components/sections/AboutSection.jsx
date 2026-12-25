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
      className="py-20 sm:py-28 bg-wb-dark text-white scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3 font-key text-xs">
              <span className="px-3 py-1 rounded-full bg-white text-wb-ink font-bold">
                EST. {clubInfo.foundedYear}
              </span>
              <span className="text-white/65">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/90"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#69A1FF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link to="/about" className="wb-btn wb-btn-primary text-xs py-2.5 px-5">
                <span>Explore Club Story &amp; Lab</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/domains"
                className="font-ui text-sm font-semibold text-white/85 hover:text-[#69A1FF] transition-colors"
              >
                View 5 Technical Domains →
              </Link>
            </div>
          </div>

          {/* Right Identity & Lab Photography (open, no nested dark card boxes) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/circuitron-logo-white.svg"
                  alt="Circuitron Official Logo"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
                <img
                  src="/assets/rvscet-logo.webp"
                  alt="RVSCET Official Logo"
                  className="w-9 h-9 object-contain rounded-lg bg-white p-1 shrink-0"
                />
              </div>
              <span className="font-key text-[11px] text-white/70">
                DEPT. OF ECE &amp; EEE
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl aspect-[16/10]">
              <img
                src="/assets/gallery/IMG-20251024-WA0003.webp"
                alt="Students prototyping electronics in the Circuitron Lab at RVSCET"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-start gap-2 font-key text-xs text-white/70">
              <MapPin className="w-4 h-4 text-[#69A1FF] shrink-0 mt-0.5" />
              <span>
                {clubInfo.address.campus}, {clubInfo.address.street},{" "}
                {clubInfo.address.city}, {clubInfo.address.state}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
