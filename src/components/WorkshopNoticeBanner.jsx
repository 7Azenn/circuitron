import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Megaphone,
  Calendar,
  Wifi,
  Cpu,
  Wrench,
  Rocket,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { featuredWorkshop } from "../data/activities";
import SpotlightCard from "./SpotlightCard";

const HIGHLIGHT_ICONS = [Wifi, Cpu, Wrench, Rocket];

export default function WorkshopNoticeBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="iot-workshop-notice"
      className="py-10 sm:py-16 border-b border-white/[0.08] relative overflow-hidden bg-gradient-to-b from-[#040d1f] via-[#050816] to-transparent scroll-mt-24"
    >
      {/* Subtle Ambient Cyan/Emerald Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[480px] h-[240px] rounded-full bg-[#00d4ff]/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpotlightCard
            spotlightColor="rgba(0, 212, 255, 0.2)"
            className="rounded-3xl border-[#00d4ff]/45 shadow-[0_20px_60px_rgba(0,0,0,0.75),0_0_40px_rgba(0,212,255,0.16)]"
          >
            {/* Top Animated Notice Ticker Header */}
            <div className="px-4 sm:px-7 py-3 bg-[#041024]/95 border-b border-[#00d4ff]/25 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#00d4ff]/15 border border-[#00d4ff]/40 text-[#00d4ff]">
                  <Megaphone className="w-3.5 h-3.5" />
                </span>
                <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span className="text-emerald-400 font-bold tracking-wider uppercase">
                    {featuredWorkshop.badge}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white font-semibold">
                  {featuredWorkshop.duration}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#00d4ff]/15 border border-[#00d4ff]/40 text-[#00d4ff] font-bold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{featuredWorkshop.schedule}</span>
                </span>
              </div>
            </div>

            {/* Notice Body Grid */}
            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Left 8 Cols: Title, Overview & Learning Tracks */}
              <div className="lg:col-span-8 space-y-4">
                <div className="space-y-2">
                  <span className="font-mono text-[11px] text-[#00d4ff] uppercase tracking-wider font-semibold block">
                    // CIRCUITRON TECHNICAL WORKSHOP NOTICE • RVSCET
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
                    5-Day Workshop on{" "}
                    <span className="text-gradient-electric">
                      Advanced IoT &amp; Its Applications
                    </span>
                  </h2>
                </div>

                <p className="text-xs sm:text-base text-steel-light leading-relaxed max-w-3xl">
                  {featuredWorkshop.description} Open for interested RVSCET students looking to upgrade their engineering skills and gain real practical lab experience.
                </p>

                {/* 4 Highlight Pills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {featuredWorkshop.highlights.map((item, idx) => {
                    const IconComp = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                    return (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-[#00d4ff]/35 transition-colors text-xs text-white/90 font-mono"
                      >
                        <IconComp className="w-4 h-4 text-[#00d4ff] shrink-0" />
                        <span>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right 4 Cols: Registration Card */}
              <div className="lg:col-span-4 rounded-2xl bg-[#040a18]/95 border border-[#00d4ff]/30 p-5 sm:p-6 space-y-4 shadow-inner">
                <div className="space-y-2.5 border-b border-white/[0.08] pb-4 font-mono text-xs">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#00d4ff] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-white/45 uppercase block">
                        WORKSHOP DATES
                      </span>
                      <span className="text-white font-bold text-sm">
                        {featuredWorkshop.schedule}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#00d4ff] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-white/45 uppercase block">
                        ORGANIZING UNIT
                      </span>
                      <span className="text-steel-light text-xs">
                        {featuredWorkshop.venue}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-white/45 uppercase block">
                        ELIGIBILITY
                      </span>
                      <span className="text-emerald-300 text-xs font-medium">
                        {featuredWorkshop.eligibility}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={featuredWorkshop.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#00d4ff] hover:bg-[#38e1ff] text-[#030914] font-display font-bold text-sm py-3 px-5 rounded-full shadow-[0_0_24px_rgba(0,212,255,0.55)] hover:shadow-[0_0_34px_rgba(0,212,255,0.8)] hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Register via Google Form</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                  <p className="text-[11px] font-mono text-center text-steel-light">
                    Seats filling fast • Complete registration ASAP
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
