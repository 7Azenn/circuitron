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
      className="relative bg-transparent lg:min-h-[calc(100vh-76px)] flex items-center py-10 sm:py-14 lg:py-12 overflow-hidden"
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
                className="inline-flex items-center gap-2 text-[11.5px] font-key font-semibold text-[#1048AA] hover:text-[#0C398A] transition-colors cursor-pointer"
              >
                <span className="h-2 w-2 rounded-full bg-[#1048AA]" />
                <span>Completed · 5-Day IoT Workshop (10–16 Dec)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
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
              <div className="inline-flex items-center gap-3 pt-1 text-left max-w-full">
                <img
                  src="/assets/rvscet-logo.webp"
                  alt="RVS College of Engineering and Technology, Jamshedpur Logo"
                  className="w-10 h-10 object-contain shrink-0 rounded-lg"
                />
                <div className="min-w-0">
                  <span className="font-key text-[10px] font-semibold uppercase tracking-wider text-[#1048AA] block leading-tight">
                    Official Club of
                  </span>
                  <span className="font-ui text-[14px] sm:text-[15px] font-bold text-[#12161C] leading-snug block">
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
                className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white hover:bg-[#E8EFFA] text-[#1048AA] font-ui font-semibold text-[15px] shadow-[0_8px_22px_-10px_rgba(16,72,170,0.24)] transition-all hover:-translate-y-0.5 cursor-pointer"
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

          {/* RIGHT: Seamless Open-Canvas 3D Prototype Beside Hero Copy */}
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
            <div className="relative h-[400px] sm:h-[470px] lg:h-[520px] w-full">
              <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2 font-key text-[11px]">
                <span className="w-2 h-2 rounded-full bg-[#1048AA]" />
                <span className="font-bold text-[#1048AA] uppercase tracking-wider">
                  01 / Interactive 3D Prototype
                </span>
              </div>
              <HeroRobot3D fullBleed={false} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
