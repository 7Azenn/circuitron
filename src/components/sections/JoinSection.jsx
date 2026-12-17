import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MessageSquare, MapPin } from "lucide-react";
import { clubInfo } from "../../data/clubInfo";

export default function JoinSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#1048AA] text-white overflow-hidden scroll-mt-[76px]"
    >
      {/* Subtle 3D perspective grid backdrop on Circuitron Blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px] overflow-hidden opacity-60"
      >
        <div className="wb-floor w-[160%] h-[500px] -ml-[30%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6"
      >
        <span className="font-key text-xs text-white/80 uppercase tracking-wider block">
          09 / Join Circuitron
        </span>

        <h2
          className="font-brand font-bold text-white tracking-[-0.04em] leading-[1.03]"
          style={{ fontSize: "clamp(32px, 4.8vw, 56px)" }}
        >
          Have an idea? <br />
          Let&apos;s build it.
        </h2>

        <p className="text-base sm:text-[17px] text-white/90 max-w-xl mx-auto leading-relaxed">
          Whether you&apos;re passionate about electronics, IoT, robotics or
          embedded systems, there&apos;s always something new to explore.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={clubInfo.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#DAE5EA] text-[#1048AA] font-ui font-bold text-base px-7 py-3.5 shadow-[0_12px_28px_-10px_rgba(8,24,60,0.45)] transition-all hover:-translate-y-0.5"
          >
            <span>Connect With Us</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-white/75 hover:border-white bg-transparent hover:bg-white/10 text-white font-ui font-semibold text-sm px-6 py-3.5 transition-all"
          >
            <Mail className="w-4 h-4 text-white" />
            <span>Contact &amp; Campus Desk</span>
          </Link>
        </div>

        <div className="pt-8 border-t border-white/20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-key text-xs text-white/85">
          <a
            href={`mailto:${clubInfo.contact.email}`}
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5 text-white" />
            <span>{clubInfo.contact.email}</span>
          </a>
          <a
            href={clubInfo.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-white" />
            <span>{clubInfo.contact.phones[0].display}</span>
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-white" />
            <span>RVSCET Jamshedpur</span>
          </span>
        </div>
      </motion.div>
    </section>
  );
}
