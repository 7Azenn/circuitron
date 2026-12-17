import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function EngineeringProgressBar({
  label,
  value = 100,
  unit = "%",
  code,
  delay = 0.08,
  className = "",
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const shouldReduceMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const easeCurve = [0.16, 1, 0.3, 1];
  const filled = shouldReduceMotion || isInView;

  return (
    <div ref={containerRef} className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between text-xs font-key">
        <div className="flex items-center gap-2 min-w-0">
          {code && <span className="text-[#1048AA] font-semibold shrink-0">{code}</span>}
          <span className="text-[#12161C] font-medium truncate">{label}</span>
        </div>
        <motion.span
          initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
          animate={{ opacity: filled ? 1 : 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: shouldReduceMotion ? 0 : delay + 0.12 }}
          className="text-[#1048AA] font-semibold tabular-nums shrink-0"
        >
          {clamped}
          {unit}
        </motion.span>
      </div>

      <div className="h-2.5 w-full bg-[#FFFFFF] border border-wb-line overflow-hidden relative rounded-full">
        <motion.div
          initial={{ scaleX: shouldReduceMotion ? clamped / 100 : 0 }}
          animate={{ scaleX: filled ? clamped / 100 : 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.85,
            delay: shouldReduceMotion ? 0 : delay,
            ease: easeCurve,
          }}
          style={{ transformOrigin: "left center", willChange: "transform" }}
          className="h-full w-full bg-[#1048AA] rounded-full relative overflow-hidden"
        >
          {!shouldReduceMotion && filled && (
            <motion.span
              aria-hidden="true"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "140%", opacity: [0, 0.45, 0] }}
              transition={{
                duration: 0.9,
                delay: delay + 0.3,
                ease: "easeOut",
              }}
              className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
