import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import HeroRobot3D from "../HeroRobot3D";
import { scrollToSectionId } from "../ScrollToTop";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1];

  const scrollToId = (id) => {
    scrollToSectionId(id);
  };

  return (
    <section
      id="home"
      className="relative bg-transparent border-b border-wb-line lg:min-h-[calc(100vh-76px)] flex items-center py-10 sm:py-14 lg:py-12 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: First Landing Page Editorial Brand + Actions */}
          <div className="lg:col-span-5 xl:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            {/* Live Workshop Pill */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: easeCurve }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              <button
                type="button"
                onClick={() => scrollToId("iot-workshop-notice")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#1048AA]/30 hover:border-[#1048AA] text-[11px] font-key font-semibold text-[#1048AA] transition-colors cursor-pointer shadow-wb-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22A653] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22A653]" />
                </span>
                <span>LIVE: 5-Day IoT Workshop (10–16 Dec)</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </motion.div>

            {/* Primary Vector Wordmark */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: easeCurve }}
              className="w-full flex flex-col items-center lg:items-start space-y-4"
            >
              <h1 className="sr-only">
                Circuitron — IoT and Embedded System Club
              </h1>
              <img
                src="/circuitron-logo.svg"
                alt="Circuitron — IOT and Embedded System Club"
                className="w-[270px] sm:w-[390px] xl:w-[440px] max-w-full h-auto select-none"
              />

              {/* Institutional Affiliation: RVS College of Engineering and Technology, Jamshedpur */}
              <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-white border border-wb-line shadow-wb-sm text-left max-w-full">
                <div className="w-10 h-10 rounded-xl bg-white border border-wb-line p-1 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/rvscet-logo.webp"
                    alt="RVS College of Engineering and Technology, Jamshedpur Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-key text-[10px] font-semibold uppercase tracking-wider text-[#1048AA] block leading-tight">
                    Official Club of
                  </span>
                  <span className="font-ui text-[13.5px] sm:text-[14.5px] font-bold text-[#12161C] leading-snug block">
                    RVS College of Engineering and Technology, Jamshedpur
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Near-black Body Copy */}
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: easeCurve }}
              className="max-w-[490px] text-[16px] sm:text-[18px] font-ui text-[#12161C] leading-[1.6]"
            >
              We build things that sense, think and connect. Learn electronics
              by making it work with your own hands.
            </motion.p>

            {/* Primary & Secondary Action Pills */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: easeCurve }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#1048AA] hover:bg-[#0C398A] text-white font-ui font-semibold text-[15px] shadow-[0_10px_24px_-10px_rgba(16,72,170,0.5)] transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Join the club
              </button>

              <button
                type="button"
                onClick={() => scrollToId("projects")}
                className="inline-flex items-center justify-center px-7 py-3 rounded-full border-[1.5px] border-[#1048AA] bg-transparent hover:bg-[#1048AA]/10 text-[#1048AA] font-ui font-semibold text-[15px] transition-all cursor-pointer"
              >
                See projects
              </button>

              <button
                type="button"
                onClick={() => scrollToId("lab-workspace")}
                className="inline-flex items-center gap-2 px-3 py-2 text-[14px] font-ui font-semibold text-[#12161C] hover:text-[#1048AA] transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#1048AA]" />
                <span>Discover Our Lab</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="font-key text-xs text-wb-ink-3"
            >
              CIRCUITRON — Explore. Experiment. Engineer.
            </motion.div>
          </div>

          {/* RIGHT: 01 / Interactive 3D Prototype Card Beside Hero */}
          <motion.div
            id="rover-3d"
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 12,
              scale: shouldReduceMotion ? 1 : 0.985,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: easeCurve }}
            className="lg:col-span-7 xl:col-span-6 scroll-mt-[84px]"
          >
            <div className="wb-panel overflow-hidden bg-white">
              <div className="px-4 py-2.5 bg-white border-b border-wb-line flex items-center justify-between font-key text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#1048AA]" />
                  <span className="font-bold text-[#1048AA] uppercase tracking-wider">
                    01 / Interactive 3D Prototype
                  </span>
                </div>
                <span className="text-wb-ink-3 hidden sm:inline">
                  4WD ESP32 Rover · Click pins to inspect
                </span>
              </div>
              <div className="relative h-[370px] sm:h-[440px] lg:h-[490px] w-full bg-white">
                <HeroRobot3D fullBleed={false} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
