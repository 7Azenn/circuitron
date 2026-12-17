import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Megaphone,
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
      className="py-12 sm:py-16 border-b border-wb-line bg-transparent scroll-mt-[84px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[26px] border border-wb-line bg-white shadow-wb-panel overflow-hidden"
        >
          {/* Top Notice Header Ticker */}
          <div className="px-5 sm:px-7 py-3.5 bg-[#F0F5F7] border-b border-wb-line flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#E8EFFA] border border-[#1048AA]/25 text-[#1048AA]">
                <Megaphone className="w-4 h-4" />
              </span>
              <div className="flex items-center gap-2 font-key text-[11px] sm:text-xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22A653] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22A653]" />
                </span>
                <span className="text-[#187941] font-bold tracking-wider uppercase">
                  {featuredWorkshop.badge}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-key text-[11px]">
              <span className="px-3 py-1 rounded-full bg-white border border-wb-line text-[#12161C] font-semibold">
                {featuredWorkshop.duration}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#E8EFFA] border border-[#1048AA]/30 text-[#1048AA] font-bold flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{featuredWorkshop.schedule}</span>
              </span>
            </div>
          </div>

          {/* Notice Body Grid */}
          <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Left 8 Cols: Official Notice Copy & Learning Tracks */}
            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-2">
                <span className="font-key text-[11px] text-[#1048AA] uppercase tracking-wider font-semibold block">
                  OFFICIAL NOTICE · CIRCUITRON WORKSHOP • ONGOING NOW
                </span>
                <h2
                  className="font-brand font-bold text-[#1048AA] tracking-[-0.035em] leading-[1.08]"
                  style={{ fontSize: "clamp(24px, 3vw, 38px)" }}
                >
                  5-Day Workshop on Advanced IoT &amp; Its Applications
                </h2>
              </div>

              <p className="text-sm sm:text-[15.5px] text-[#12161C] leading-relaxed max-w-3xl">
                {featuredWorkshop.description} Designed to give interested RVSCET
                students an immersive opportunity to upgrade their technical skills
                and gain hands-on engineering knowledge.
              </p>

              {/* 4 Highlight Pills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {featuredWorkshop.highlights.map((item, idx) => {
                  const IconComp = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                  return (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F0F5F7] border border-wb-line text-xs text-[#12161C] font-ui font-medium"
                    >
                      <IconComp className="w-4 h-4 text-[#1048AA] shrink-0" />
                      <span>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 4 Cols: Schedule Card */}
            <div className="lg:col-span-4 rounded-2xl bg-[#F0F5F7] border border-wb-line p-5 sm:p-6 space-y-4">
              <div className="space-y-3 border-b border-wb-line pb-4 font-key text-xs">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#1048AA] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-wb-ink-3 uppercase block">
                      WORKSHOP DATES
                    </span>
                    <span className="text-[#12161C] font-bold text-sm">
                      {featuredWorkshop.schedule}
                    </span>
                    <span className="block text-[10.5px] text-[#187941] font-semibold mt-0.5">
                      ● Active &amp; Ongoing Now
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1048AA] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-wb-ink-3 uppercase block">
                      ORGANIZING CLUB &amp; VENUE
                    </span>
                    <span className="text-[#12161C] text-xs">
                      {featuredWorkshop.venue}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#22A653] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-wb-ink-3 uppercase block">
                      ELIGIBILITY
                    </span>
                    <span className="text-[#12161C] text-xs font-medium">
                      {featuredWorkshop.eligibility}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <EngineeringProgressBar
                  code="DAY 04"
                  label="Workshop Schedule Progress"
                  value={57}
                  unit="%"
                  delay={0.18}
                />
                <div className="w-full rounded-xl bg-[#E9F8EE] border border-[#22A653]/30 py-3 px-4 flex items-center justify-center gap-2 font-key text-xs font-bold text-[#187941]">
                  <span className="h-2 w-2 rounded-full bg-[#22A653]" />
                  <span>Workshop Live · 10th – 16th Dec 2026</span>
                </div>
                <p className="text-[11px] font-key text-center text-wb-ink-3">
                  Practical demonstrations &amp; hands-on lab sessions ongoing
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
