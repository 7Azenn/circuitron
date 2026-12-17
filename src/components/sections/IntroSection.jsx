import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, Cpu, Wrench } from "lucide-react";

const PILLARS = [
  {
    code: "01",
    title: "EXPLORE",
    headline: "Understand the technology behind intelligent systems.",
    detail:
      "Dive into microcontroller architectures, sensor physics, communication protocols, and circuit topologies.",
    icon: Compass,
    specs: ["ESP32 & AVR", "I2C / SPI / UART", "Analog & Digital"],
  },
  {
    code: "02",
    title: "EXPERIMENT",
    headline: "Connect components, test circuits and discover how hardware works.",
    detail:
      "Prototype rapidly on breadboards, probe live signals, verify pinouts, and iterate safely in a guided lab.",
    icon: Cpu,
    specs: ["Breadboard Testing", "Signal Verification", "Sensor Calibration"],
  },
  {
    code: "03",
    title: "BUILD",
    headline: "Transform ideas into real-world electronic and robotic projects.",
    detail:
      "Take concepts from 3D chassis and firmware code all the way to field-tested autonomous rovers and IoT nodes.",
    icon: Wrench,
    specs: ["3D Chassis & CAD", "Embedded Firmware", "Field Deployment"],
  },
];

export default function IntroSection() {
  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1];

  return (
    <section
      id="explore"
      className="py-20 sm:py-28 border-b border-wb-line wb-grid-bg-subtle relative scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: easeCurve }}
          className="space-y-6 max-w-5xl"
        >
          <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
            03 / Introduction · All in one place
          </span>

          <h2
            className="font-brand font-bold text-[#1048AA] tracking-[-0.05em] leading-[0.98]"
            style={{ fontSize: "clamp(38px, 6.2vw, 88px)" }}
          >
            All you need to <br />
            build, in one place.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 max-w-4xl">
            <p className="text-base text-wb-ink font-medium leading-relaxed">
              From the first circuit to an intelligent connected machine,
              Circuitron brings electronics, embedded systems and robotics
              together.
            </p>
            <p className="text-[15px] text-wb-ink-2 leading-relaxed">
              That circuit in your head? Build it here. Give it sensors. Give it
              intelligence. Connect, experiment and bring your ideas to life.
            </p>
          </div>
        </motion.div>

        {/* Three Distinct Feature Areas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.07,
                  ease: easeCurve,
                }}
                className="wb-panel p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-key text-xs text-wb-orange font-semibold tracking-wide">
                      {item.code} — {item.title}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#E8EFFA] flex items-center justify-center text-wb-orange">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-brand font-bold text-xl text-[#1048AA] tracking-[-0.03em] leading-snug">
                    {item.headline}
                  </h3>

                  <p className="text-[15px] text-wb-ink-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="pt-4 border-t border-wb-line flex flex-wrap gap-1.5">
                  {item.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-2.5 py-1 rounded-lg bg-wb-bench border border-wb-line font-key text-[11px] text-wb-ink-2"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
