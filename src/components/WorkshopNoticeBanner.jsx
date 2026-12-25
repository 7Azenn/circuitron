import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Wifi,
  Cpu,
  Wrench,
  Rocket,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { featuredWorkshop } from "../data/activities";
import EngineeringProgressBar from "./EngineeringProgressBar";

const HIGHLIGHT_ICONS = [Wifi, Cpu, Wrench, Rocket];

export default function WorkshopNoticeBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="iot-workshop-notice"
      className="py-16 sm:py-20 bg-white/70 backdrop-blur-xs scroll-mt-[84px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Left 7 Cols: Open Editorial Workshop Recap */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3 font-key text-[11px] text-[#1048AA] uppercase tracking-wider font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#1048AA]" />
              <span>WORKSHOP RECAP · {featuredWorkshop.badge}</span>
              <span className="text-wb-ink-3">·</span>
              <span className="text-wb-ink-2">{featuredWorkshop.duration}</span>
            </div>

            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.035em] leading-[1.06]"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              5-Day Workshop on Advanced IoT &amp; Its Applications
            </h2>

            <p className="text-[15px] sm:text-base text-[#12161C] leading-relaxed max-w-2xl">
              {featuredWorkshop.description} RVSCET student participants built
              working sensor circuits, tested breadboard prototypes, and completed
              live microcontroller hardware sessions across all five days.
            </p>

            {/* Open 2x2 Key Highlights (no inner card boxes) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
              {featuredWorkshop.highlights.map((item, idx) => {
                const IconComp = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-[#12161C] font-ui font-medium"
                  >
                    <IconComp className="w-4 h-4 text-[#1048AA] shrink-0" />
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 font-key text-xs text-wb-ink-2">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#1048AA] shrink-0" />
                <strong className="text-[#12161C]">{featuredWorkshop.schedule}</strong>
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1048AA] shrink-0" />
                <span>{featuredWorkshop.venue}</span>
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Clean Workshop Photo + Completion Progress */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-wb-panel">
              <img
                src={featuredWorkshop.image}
                alt="Hands-on Arduino and IoT breadboard session during the 5-Day Workshop on Advanced IoT & Its Applications"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 font-key text-[10px] font-bold text-[#1048AA] uppercase tracking-wider">
                5-Day IoT Workshop Photo
              </span>
            </div>

            <EngineeringProgressBar
              code="DAY 05 / 05"
              label="Workshop Completed Successfully"
              value={100}
              unit="%"
              delay={0.18}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
