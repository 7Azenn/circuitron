import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ExternalLink,
  ArrowUpRight,
  Cpu,
  Layers,
  Wrench,
  CheckCircle2,
  Calendar,
  X,
  FileText,
  Code,
  Sparkles,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import { projects } from "../data/projects";
import { technicalDomains } from "../data/domains";
import EngineeringProgressBar from "../components/EngineeringProgressBar";

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1];
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalProject, setActiveModalProject] = useState(null);

  const domainFilterOptions = ["All", ...technicalDomains.map((d) => d.title)];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesDomain =
        selectedDomain === "All" ||
        project.domain.toLowerCase().includes(selectedDomain.toLowerCase());

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query)) ||
        project.contributors.some((c) => c.toLowerCase().includes(query));

      return matchesDomain && matchesSearch;
    });
  }, [selectedDomain, searchQuery]);

  return (
    <div className="bg-wb-canvas text-wb-ink min-h-screen">
      <PageHeader
        code="// 03-PROJECTS"
        tagline="DOCUMENTED HARDWARE ARTIFACTS"
        title="Hardware &amp; IoT Project Showcase."
        description="Explore functional embedded devices, autonomous rovers, and sensor telemetry systems engineered by Circuitron at RVSCET Jamshedpur."
        breadcrumbs={[{ name: "Projects" }]}
      />

      {/* Controls Bar: Filters & Search */}
      <section className="border-b border-wb-line bg-white/95 backdrop-blur-xl py-6 sticky top-16 sm:top-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Domain Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              <span className="text-xs font-key text-wb-orange uppercase tracking-wider shrink-0 mr-1 hidden sm:inline-flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse"></span>
                FILTER DOMAIN:
              </span>
              {domainFilterOptions.map((domainName) => (
                <button
                  key={domainName}
                  type="button"
                  onClick={() => setSelectedDomain(domainName)}
                  className={`px-3.5 py-1.5 text-xs font-key rounded-full border transition-all whitespace-nowrap shadow-sm ${
                    selectedDomain === domainName
                      ? "bg-wb-orange text-white border-wb-orange font-bold "
                      : "bg-wb-bench hover:bg-wb-bench border-wb-line text-wb-ink-2 hover:text-wb-ink"
                  }`}
                >
                  {domainName}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-wb-orange absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search tech, components, title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full bg-wb-bench border border-wb-line focus:border-wb-orange/40 pl-10 pr-9 py-2 text-xs font-key text-wb-ink placeholder:text-wb-ink-2/60 focus:outline-none backdrop-blur-md transition-all shadow-inner focus:"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-wb-ink-2 hover:text-wb-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

          {/* Results Summary */}
          <div className="pt-4 flex items-center justify-between text-xs font-key text-wb-ink-2 border-t border-wb-line mt-4">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan"></span>
              <span>SHOWING {filteredProjects.length} OF {projects.length} PROJECTS</span>
            </span>
            {searchQuery && (
              <span className="text-wb-orange font-semibold">
                KEYWORD: "{searchQuery}"
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {filteredProjects.length === 0 ? (
            <div className="p-12 text-center rounded-2xl wb-panel border-wb-line space-y-4">
              <p className="font-key text-sm text-wb-ink-2">
                NO PROJECTS MATCHED YOUR FILTER CRITERIA.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDomain("All");
                  setSearchQuery("");
                }}
                className="wb-btn wb-btn-secondary text-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  id={project.id}
                  layout
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : (idx % 4) * 0.08, ease: easeCurve }}
                  whileHover={shouldReduceMotion ? {} : { y: -4, transition: { duration: 0.2 } }}
                  className="group rounded-2xl wb-panel flex flex-col justify-between overflow-hidden shadow-xl"
                >
                  {/* Image Frame (Full Image Cleanly Visible) */}
                  <div className="relative h-60 sm:h-72 bg-wb-bench overflow-hidden border-b border-wb-line flex items-center justify-center p-3">
                    <img
                      src={project.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-20 scale-110 pointer-events-none"
                    />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-lg drop-shadow-[0_10px_25px_rgba(0,0,0,0.7)] group-hover:scale-102 transition-transform duration-500"
                    />

                    <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] font-key bg-white/95 backdrop-blur-md border border-wb-orange/40 text-wb-orange font-bold ">
                        {project.status}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 z-20">
                      <span className="px-3 py-1 rounded-full text-[10px] font-key bg-white/95 backdrop-blur-md border border-wb-line text-wb-ink">
                        {project.year}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between text-xs font-key bg-white/95 px-3 py-1.5 rounded-lg border border-wb-line backdrop-blur-md">
                      <span className="text-wb-orange font-bold flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        {project.domain}
                      </span>
                      <span className="text-wb-ink-2 text-[10px]">RVSCET LAB BUILD</span>
                    </div>
                  </div>

                  {/* Body Details */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <h3 className="font-brand font-extrabold text-xl sm:text-2xl text-[#1048AA] group-hover:text-wb-orange transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-wb-ink-2 leading-relaxed font-light">
                        {project.description}
                      </p>

                      {/* Engineering Highlights */}
                      {project.highlights && (
                        <div className="space-y-1.5 pt-2">
                          <span className="font-key text-[11px] text-wb-ink uppercase tracking-wider block font-semibold">
                            KEY HIGHLIGHTS:
                          </span>
                          {project.highlights.map((h, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-wb-ink-2">
                              <span className="text-wb-orange font-bold font-key">›</span>
                              <span className="text-wb-ink-3">{h}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Components / Stack */}
                      <div className="pt-2">
                        <span className="font-key text-[11px] text-wb-ink-2 uppercase tracking-wider block mb-2 font-medium">
                          COMPONENTS &amp; HARDWARE STACK:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-key bg-[#E8EFFA] border border-wb-orange/40 text-wb-orange font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Contributors & Actions */}
                    <div className="pt-4 border-t border-wb-line flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="font-key text-[11px] text-wb-ink-2">
                        <span className="text-wb-ink-3">BY: </span>
                        <span className="text-wb-ink-3">{project.contributors.join(" • ")}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="font-brand font-semibold text-xs text-wb-orange hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                        >
                          <span>Full Specifications</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Project Specs Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-xl p-4 sm:p-6"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              initial={{ scale: shouldReduceMotion ? 1 : 0.96, opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: shouldReduceMotion ? 1 : 0.96, opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              transition={{ duration: 0.24, ease: easeCurve }}
              className="relative max-w-3xl w-full rounded-2xl wb-panel border-wb-line shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-wb-line bg-white/95 text-xs font-key">
                <span className="text-wb-orange font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-wb-orange"></span>
                  PROJECT SPECIFICATION SHEET
                </span>
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="p-1 rounded-lg text-wb-ink-2 hover:text-wb-ink hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-full text-xs font-key bg-[#E8EFFA] text-wb-orange border border-wb-orange/40 font-bold inline-block">
                    {activeModalProject.domain}
                  </span>
                  <h3 className="font-brand font-extrabold text-2xl sm:text-3xl text-[#1048AA]">
                    {activeModalProject.title}
                  </h3>
                  <p className="font-key text-xs text-wb-ink-2">
                    Status: <span className="text-wb-orange font-semibold">{activeModalProject.status}</span> • Academic Year: {activeModalProject.year}
                  </p>
                </div>

                <div className="h-64 sm:h-80 rounded-xl overflow-hidden border border-wb-line relative bg-wb-bench flex items-center justify-center p-3">
                  <img
                    src={activeModalProject.image}
                    alt={activeModalProject.title}
                    className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-lg shadow-wb-sm"
                  />
                </div>

                <div className="space-y-2">
                  <h4 className="font-brand font-bold text-sm text-[#1048AA] uppercase tracking-wider">
                    Description &amp; Operation
                  </h4>
                  <p className="text-sm text-wb-ink-2 leading-relaxed font-light">
                    {activeModalProject.description}
                  </p>
                </div>

                {activeModalProject.highlights && (
                  <div className="space-y-2">
                    <h4 className="font-brand font-bold text-sm text-[#1048AA] uppercase tracking-wider">
                      Technical Highlights
                    </h4>
                    <ul className="space-y-1.5 text-xs text-wb-ink-2 font-key">
                      {activeModalProject.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-wb-orange font-bold">›</span>
                          <span className="text-wb-ink-3">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="font-brand font-bold text-sm text-[#1048AA] uppercase tracking-wider">
                    Hardware &amp; Firmware Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-key bg-[#E8EFFA] border border-wb-orange/40 text-wb-orange font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verification & Bench Metrics */}
                <div className="space-y-3 pt-2">
                  <span className="font-key text-[11px] text-wb-orange uppercase tracking-wider block font-semibold">
                    BENCHMARK &amp; REPRODUCIBILITY METRICS:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <EngineeringProgressBar
                      code="VERIF-01"
                      label="Laboratory Test Bench Pass"
                      value={100}
                      color="lime"
                      delay={0.15}
                    />
                    <EngineeringProgressBar
                      code="VERIF-02"
                      label="Documentation Completeness"
                      value={96}
                      color="lime"
                      delay={0.25}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-wb-line text-xs font-key text-wb-ink-2">
                  <span>CONTRIBUTORS: </span>
                  <span className="text-wb-ink font-medium">{activeModalProject.contributors.join(", ")}</span>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-wb-line bg-white/95 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  className="wb-btn wb-btn-secondary py-2 px-5 text-xs"
                >
                  Close Specification
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
