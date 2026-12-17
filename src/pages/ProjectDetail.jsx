import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Cpu, Users } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="bg-wb-canvas text-wb-ink min-h-[75vh] flex flex-col items-center justify-center px-4 py-24 text-center space-y-5">
        <h1 className="font-brand font-bold text-3xl text-[#1048AA]">
          Project Not Found
        </h1>
        <p className="font-key text-xs text-wb-ink-3">
          No documented build matches ID &ldquo;{id}&rdquo;.
        </p>
        <Link to="/projects" className="wb-btn wb-btn-primary">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-wb-canvas text-wb-ink min-h-screen">
      <PageHeader
        code={project.category.toUpperCase()}
        tagline={`${project.domain} · ${project.year}`}
        title={project.title}
        description={project.description}
        breadcrumbs={[
          { name: "Projects", path: "/projects" },
          { name: project.title },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-key text-xs text-wb-orange font-semibold hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 wb-panel p-4">
              <div className="h-72 sm:h-96 rounded-xl bg-wb-bench border border-wb-line flex items-center justify-center p-3">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-5 wb-panel space-y-4">
                <div className="flex items-center justify-between font-key text-xs border-b border-wb-line pb-3">
                  <span className="text-wb-ink-3">STATUS</span>
                  <span className="text-wb-orange font-bold">{project.status}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs font-key text-wb-ink">
                  <Users className="w-4 h-4 text-wb-orange shrink-0 mt-0.5" />
                  <span>{project.contributors.join(" · ")}</span>
                </div>
              </div>

              {project.highlights && (
                <div className="p-5 wb-panel space-y-3">
                  <span className="font-key text-xs text-wb-ink uppercase tracking-wider font-semibold block">
                    Engineering Highlights
                  </span>
                  {project.highlights.map((hl, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-wb-ink-2 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-wb-axis shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-5 wb-panel space-y-3">
                <span className="font-key text-xs text-wb-ink uppercase tracking-wider font-semibold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-wb-orange" />
                  <span>Hardware &amp; Firmware Stack</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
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
        </div>
      </section>
    </div>
  );
}
