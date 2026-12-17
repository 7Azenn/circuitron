import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight, X, CheckCircle2, Cpu } from "lucide-react";
import { projects, projectCategories } from "../../data/projects";

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [detailProject, setDetailProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-b border-wb-line bg-wb-canvas scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
              10 / Project Showcase
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.04]"
              style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
            >
              Built from curiosity. <br />
              Driven by innovation.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Verified hardware and IoT prototypes designed, wired, and
              demonstrated by Circuitron members at RVSCET Jamshedpur.
            </p>
          </div>

          <Link to="/projects" className="wb-btn wb-btn-secondary self-start md:self-auto shrink-0 text-sm">
            <span>View Full Archive</span>
            <ArrowRight className="w-4 h-4 text-wb-orange" />
          </Link>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-ui font-semibold border transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-wb-orange text-white border-wb-orange"
                  : "bg-wb-bench border-wb-line text-wb-ink-2 hover:text-wb-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group wb-panel overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div>
                <div className="px-4 py-2.5 bg-wb-bench border-b border-wb-line flex items-center justify-between text-[11px] font-key">
                  <span className="text-wb-orange font-semibold uppercase">{project.category}</span>
                  <span className="text-wb-ink-3">{project.year}</span>
                </div>

                <div className="relative h-56 bg-[#F6F9FB] flex items-center justify-center p-3 border-b border-wb-line overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="font-brand font-bold text-lg text-[#1048AA] tracking-[-0.03em] group-hover:text-wb-orange transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-wb-ink-2 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-lg bg-wb-bench border border-wb-line font-key text-[10px] text-wb-ink-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-wb-line flex items-center justify-between text-xs font-ui font-semibold">
                <button
                  type="button"
                  onClick={() => setDetailProject(project)}
                  className="text-wb-orange hover:underline flex items-center gap-1"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <Link
                  to={`/projects/${project.id}`}
                  className="text-wb-ink-3 hover:text-wb-ink transition-colors font-key text-[11px]"
                >
                  Specs Page →
                </Link>
              </div>
            </motion.article>
          ))}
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
                  className="p-1.5 rounded-lg bg-white border border-wb-line text-wb-ink hover:border-wb-orange"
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
