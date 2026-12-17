import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { facultyAdvisors, executiveTeam, coreTeam } from "../../data/team";

export default function TeamSection() {
  const allStudentLeads = [...executiveTeam, ...coreTeam];
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="team"
      className="py-20 sm:py-28 border-b border-wb-line bg-transparent scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
              08 / Team Section
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.04]"
              style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
            >
              The people behind <br />
              the circuits.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Faculty coordinators and student engineering leads guiding
              laboratory operations, workshops, and hardware builds at RVSCET.
            </p>
          </div>

          <Link to="/team" className="wb-btn wb-btn-secondary self-start md:self-auto shrink-0 text-sm">
            <span>View Full Directory</span>
            <ArrowRight className="w-4 h-4 text-wb-orange" />
          </Link>
        </div>

        <div className="space-y-4">
          <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
            Faculty Advisory &amp; Principal Investigators
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facultyAdvisors.map((fac, idx) => (
              <motion.div
                key={fac.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="wb-panel p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center sm:items-start hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl overflow-hidden bg-wb-bench border border-wb-line">
                  <img
                    src={fac.image}
                    alt={fac.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="space-y-1.5 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8EFFA] text-[#1048AA] font-key text-[10px] font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{fac.tier}</span>
                  </div>
                  <h3 className="font-brand font-bold text-lg text-[#1048AA] tracking-[-0.02em]">
                    {fac.name}
                  </h3>
                  <p className="font-ui text-xs font-semibold text-wb-ink">{fac.role}</p>
                  <p className="font-key text-[11px] text-wb-ink-3">{fac.department}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
            Executive &amp; Core Student Leads
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {allStudentLeads.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.38,
                  delay: shouldReduceMotion ? 0 : Math.min(idx * 0.03, 0.21),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group wb-panel p-4 flex flex-col justify-between space-y-4 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="space-y-3">
                  <div className="aspect-square rounded-xl overflow-hidden bg-wb-bench border border-wb-line">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <span className="font-key text-[10px] text-wb-orange uppercase tracking-wider block font-semibold">
                      {member.designation || member.role}
                    </span>
                    <h3 className="font-brand font-bold text-sm sm:text-base text-[#1048AA] truncate tracking-[-0.02em]">
                      {member.name}
                    </h3>
                    <p className="font-key text-[11px] text-wb-ink-3 truncate">
                      {member.department}
                    </p>
                  </div>
                </div>

                {member.linkedin && (
                  <div className="pt-2.5 border-t border-wb-line flex items-center justify-between text-[11px] font-key">
                    <span className="text-wb-ink-3">CIRCUITRON</span>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-wb-ink hover:text-wb-orange flex items-center gap-1 font-semibold transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
