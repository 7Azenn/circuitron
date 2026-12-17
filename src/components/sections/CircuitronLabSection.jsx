import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Esp32SoundLab from "../Esp32SoundLab";

export default function CircuitronLabSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="lab-workspace"
      className="py-20 sm:py-24 border-b border-wb-line bg-transparent scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl"
        >
          <span className="font-key text-xs text-wb-ink-3 tracking-wider uppercase block">
            02 / The Circuitron Lab · Interactive 3D Workspace
          </span>
          <h2
            className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.02]"
            style={{ fontSize: "clamp(32px, 4.2vw, 52px)" }}
          >
            Your ideas. <br />
            Your engineering playground.
          </h2>
          <p className="text-[15px] sm:text-base text-wb-ink-2">
            Explore real ESP32 hardware on an interactive 3D breadboard. Switch siren
            waveforms, adjust LEDC PWM step timings, inspect pinouts, and run your
            sketch live.
          </p>
        </motion.div>

        {/* Interactive ESP32 Sound Lab (#sound) */}
        <motion.div
          id="sound"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-[88px]"
        >
          <Esp32SoundLab />
        </motion.div>
      </div>
    </section>
  );
}
