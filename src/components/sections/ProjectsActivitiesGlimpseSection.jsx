import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calendar, CheckCircle2, Cpu, MapPin, X } from "lucide-react";
import { projects } from "../../data/projects";
import { completedActivities, upcomingActivities } from "../../data/activities";

export default function ProjectsActivitiesGlimpseSection() {
  const [detailProject, setDetailProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = projects.slice(0, 3);
  const featuredActivities = completedActivities.slice(0, 3);
  const clinicHighlight = upcomingActivities[0];

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-wb-line bg-transparent scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
              06B / Glimpses · Projects &amp; Activities
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.04]"
              style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
            >
              Glimpses of projects <br />
              and activities.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              A quick look at verified hardware prototypes, lab workshops, and
              robotics trials built by Circuitron members at RVSCET Jamshedpur.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/projects" className="wb-btn wb-btn-secondary text-xs py-2.5 px-4">
              <span>All Projects</span>
              <ArrowRight className="w-4 h-4 text-wb-orange" />
            </Link>
            <Link to="/activities" className="wb-btn wb-btn-secondary text-xs py-2.5 px-4">
              <span>All Activities</span>
              <ArrowRight className="w-4 h-4 text-wb-orange" />
            </Link>
          </div>
        </div>

        {/* Part 1: Featured Project Glimpses */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider">
              Hardware &amp; IoT Project Highlights
            </span>
            <Link
              to="/projects"
              className="font-key text-xs text-[#1048AA] font-semibold hover:underline flex items-center gap-1"
            >
              <span>Full Project Archive ({projects.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group wb-panel overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div>
                  <div className="px-4 py-2.5 bg-wb-bench border-b border-wb-line flex items-center justify-between text-[11px] font-key">
                    <span className="text-wb-orange font-semibold uppercase">{project.category}</span>
                    <span className="text-wb-ink-3">{project.year}</span>
                  </div>

                  <div className="relative h-48 bg-[#F6F9FB] flex items-center justify-center p-3 border-b border-wb-line overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4 sm:p-5 space-y-2.5">
                    <h3 className="font-brand font-bold text-base sm:text-lg text-[#1048AA] tracking-[-0.03em] group-hover:text-wb-orange transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-wb-ink-2 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-lg bg-wb-bench border border-wb-line font-key text-[10px] text-wb-ink-2"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-3 border-t border-wb-line flex items-center justify-between text-xs font-ui font-semibold">
                  <button
                    type="button"
                    onClick={() => setDetailProject(project)}
                    className="text-wb-orange hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Quick Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    to={`/projects/${project.id}`}
                    className="text-wb-ink-3 hover:text-wb-ink transition-colors font-key text-[11px]"
                  >
                    Specs →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Part 2: Activities & Workshops Glimpses */}
        <div id="activities" className="space-y-4 pt-2 scroll-mt-[88px]">
          <div className="flex items-center justify-between gap-4">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider">
              Workshops, Trials &amp; Lab Clinics
            </span>
            <Link
              to="/activities"
              className="font-key text-xs text-[#1048AA] font-semibold hover:underline flex items-center gap-1"
            >
              <span>Explore Activities Schedule</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredActivities.map((act, idx) => (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="wb-panel p-4 flex flex-col justify-between space-y-3 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="space-y-2.5">
                  <div className="h-36 rounded-xl bg-wb-bench border border-wb-line flex items-center justify-center p-2 overflow-hidden">
                    <img
                      src={act.image}
                      alt={act.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-key">
                    <span className="px-2 py-0.5 rounded-full bg-[#E8EFFA] text-[#1048AA] font-semibold truncate">
                      {act.badge}
                    </span>
                    <span className="text-wb-ink-3 shrink-0">{act.date}</span>
                  </div>
                  <h3 className="font-brand font-bold text-sm sm:text-base text-[#1048AA] tracking-[-0.025em]">
                    {act.title}
                  </h3>
                  <p className="text-xs text-wb-ink-2 leading-relaxed line-clamp-2">
                    {act.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-wb-line font-key text-[10px] text-wb-ink-3 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-wb-orange shrink-0" />
                  <span className="truncate">{act.venue}</span>
                </div>
              </motion.div>
            ))}

            {clinicHighlight && (
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="wb-panel p-4 sm:p-5 flex flex-col justify-between space-y-3 bg-[#F6F9FB]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-key text-[10px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E8EFFA] text-wb-orange font-semibold">
                      {clinicHighlight.badge}
                    </span>
                    <span className="text-wb-ink-3">{clinicHighlight.status}</span>
                  </div>
                  <h3 className="font-brand font-bold text-base sm:text-lg text-[#1048AA] tracking-[-0.03em]">
                    {clinicHighlight.title}
                  </h3>
                  <div className="space-y-1 font-key text-xs text-wb-ink">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-wb-orange shrink-0" />
                      <span>{clinicHighlight.schedule}</span>
                    </div>
                    <div className="text-[11px] text-wb-ink-3">{clinicHighlight.venue}</div>
                  </div>
                  <p className="text-xs text-wb-ink-2 leading-relaxed line-clamp-3">
                    {clinicHighlight.description}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-wb-line flex items-center justify-between gap-2">
                  <span className="font-key text-[10.5px] text-wb-green font-semibold truncate">
                    {clinicHighlight.eligibility}
                  </span>
                  <Link
                    to="/activities"
                    className="font-key text-[11px] text-[#1048AA] font-semibold hover:underline shrink-0"
                  >
                    More →
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {detailProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={detailProject.title}
            className="fixed inset-0 z-[100] bg-wb-ink/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setDetailProject(null)}
          >
            <div
              className="max-w-2xl w-full wb-panel overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 bg-wb-bench border-b border-wb-line flex items-center justify-between">
                <div className="font-key text-xs text-wb-orange font-semibold">
                  {detailProject.category.toUpperCase()} · {detailProject.year}
                </div>
                <button
                  type="button"
                  onClick={() => setDetailProject(null)}
                  className="p-1.5 rounded-lg bg-white border border-wb-line text-wb-ink hover:border-wb-orange cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 overflow-y-auto space-y-5 bg-white">
                <div className="h-60 rounded-xl bg-wb-bench border border-wb-line flex items-center justify-center p-3">
                  <img
                    src={detailProject.image}
                    alt={detailProject.title}
                    className="max-h-full max-w-full object-contain rounded-lg"
                  />
                </div>

                <div className="space-y-2">
                  <span className="font-key text-[11px] text-wb-ink-3">
                    {detailProject.status} · {detailProject.contributors.join(" · ")}
                  </span>
                  <h3 className="font-brand font-bold text-2xl text-[#1048AA] tracking-[-0.03em]">
                    {detailProject.title}
                  </h3>
                  <p className="text-sm text-wb-ink-2 leading-relaxed">
                    {detailProject.description}
                  </p>
                </div>

                {detailProject.highlights && (
                  <div className="space-y-2">
                    <span className="font-key text-xs text-wb-ink uppercase tracking-wider font-semibold block">
                      Engineering Highlights
                    </span>
                    {detailProject.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-wb-ink-2">
                        <CheckCircle2 className="w-4 h-4 text-wb-axis shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <span className="font-key text-xs text-wb-ink uppercase tracking-wider font-semibold flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-wb-orange" />
                    <span>Technology Stack</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {detailProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-wb-bench border border-wb-line font-key text-xs text-wb-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
