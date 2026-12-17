import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

export default function PageHeader({
  code,
  title,
  tagline,
  description,
  badge = "CIRCUITRON OFFICIAL",
  breadcrumbs = [],
}) {
  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1];

  return (
    <section className="relative py-14 sm:py-20 border-b border-wb-line wb-grid-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 text-xs font-key text-wb-ink-3 px-3.5 py-1.5 rounded-full bg-white border border-wb-line shadow-wb-sm">
            <Link to="/" className="hover:text-wb-orange transition-colors">
              ROOT
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <span className="text-wb-line">/</span>
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-wb-orange transition-colors">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-wb-ink font-semibold">{crumb.name}</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {code && (
              <span className="px-3 py-1 rounded-full font-key text-xs bg-[#E8EFFA] text-wb-orange border border-wb-orange/30 font-semibold">
                {code}
              </span>
            )}
            <span className="px-3 py-1 rounded-full font-key text-[11px] bg-white text-wb-ink-2 border border-wb-line">
              {badge}
            </span>
          </div>
        </div>

        <div className="max-w-4xl space-y-4">
          {tagline && (
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: easeCurve }}
              className="font-key text-xs sm:text-sm text-wb-orange uppercase tracking-wider font-semibold flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-wb-orange" />
              <span>{tagline}</span>
            </motion.p>
          )}

          <motion.h1
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: easeCurve }}
            className="text-3xl sm:text-5xl lg:text-6xl font-brand font-bold text-[#1048AA] tracking-tight leading-[1.06]"
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: easeCurve }}
              className="text-base sm:text-lg text-wb-ink-2 leading-relaxed max-w-2xl pt-1"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
