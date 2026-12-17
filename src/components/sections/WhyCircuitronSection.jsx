import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const CARDS = [
  {
    code: "01",
    title: "LEARN BY BUILDING",
    desc: "Learn electronics through practical experiments and hands-on projects.",
    diagram: (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <rect x="14" y="18" width="192" height="60" rx="10" fill="#FFFFFF" stroke="#C3D2D9" />
        <rect x="34" y="34" width="60" height="28" rx="6" fill="#12161C" />
        <path d="M94 48 H134" stroke="#1048AA" strokeWidth="2.5" strokeDasharray="4 4" />
        <circle cx="156" cy="48" r="14" fill="#DAE5EA" stroke="#12161C" strokeWidth="2" />
        <circle cx="156" cy="48" r="5" fill="#1048AA" />
      </svg>
    ),
  },
  {
    code: "02",
    title: "EXPLORE TECHNOLOGY",
    desc: "Discover microcontrollers, sensors, embedded systems and IoT.",
    diagram: (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <rect x="82" y="20" width="56" height="56" rx="8" fill="#12161C" />
        {[30, 42, 54, 66].map((y) => (
          <g key={y}>
            <line x1="66" y1={y} x2="82" y2={y} stroke="#1048AA" strokeWidth="2" />
            <line x1="138" y1={y} x2="154" y2={y} stroke="#5B88D8" strokeWidth="2" />
          </g>
        ))}
        <circle cx="110" cy="48" r="10" fill="#DAE5EA" />
      </svg>
    ),
  },
  {
    code: "03",
    title: "CREATE REAL PROJECTS",
    desc: "Turn technical knowledge into functioning hardware prototypes.",
    diagram: (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <rect x="46" y="34" width="128" height="28" rx="7" fill="#1048AA" />
        <circle cx="72" cy="64" r="13" fill="#12161C" stroke="#DAE5EA" strokeWidth="2" />
        <circle cx="148" cy="64" r="13" fill="#12161C" stroke="#DAE5EA" strokeWidth="2" />
        <rect x="92" y="20" width="36" height="14" rx="3" fill="#2B6CB0" />
      </svg>
    ),
  },
  {
    code: "04",
    title: "BUILD TOGETHER",
    desc: "Collaborate with other engineering students, share ideas and develop skills.",
    diagram: (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <line x1="56" y1="48" x2="110" y2="28" stroke="#1048AA" strokeWidth="2" />
        <line x1="110" y1="28" x2="164" y2="48" stroke="#12161C" strokeWidth="2" />
        <line x1="56" y1="48" x2="164" y2="48" stroke="#C3D2D9" strokeWidth="2" />
        <circle cx="56" cy="48" r="12" fill="#FFFFFF" stroke="#12161C" strokeWidth="2" />
        <circle cx="110" cy="28" r="12" fill="#1048AA" />
        <circle cx="164" cy="48" r="12" fill="#FFFFFF" stroke="#12161C" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function WhyCircuitronSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-circuitron"
      className="py-20 sm:py-28 border-b border-wb-line bg-transparent scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
            03 / Features · Why Circuitron
          </span>
          <h2
            className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.04]"
            style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
          >
            Why builders choose Circuitron.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARDS.map((card, idx) => (
            <motion.div
              key={card.code}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group wb-panel p-5 flex flex-col justify-between space-y-5 hover:-translate-y-1 transition-transform"
            >
              <div className="space-y-4">
                <div className="rounded-xl wb-grid-bg border border-wb-line p-3">
                  {card.diagram}
                </div>
                <span className="font-key text-xs text-wb-orange font-semibold block">
                  {card.code} — {card.title}
                </span>
              </div>
              <p className="text-[15px] text-wb-ink-2 leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
