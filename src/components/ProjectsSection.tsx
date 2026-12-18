"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "Full Stack", "AI / ML"];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase border border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                Featured Projects
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Selected engineering work &amp; active concepts.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Deployed full-stack web applications paired with an AI/NLP system currently in the concept and design stage.
              </p>
            </Reveal>
          </div>

          {/* Filter Pills */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04]"
            >
              {FILTERS.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => {
            const isConcept = project.status === "concept";
            const spanClass =
              filter === "All" && project.id === "car-rental"
                ? "md:col-span-2 lg:col-span-2"
                : "";

            return (
              <Reveal key={project.id} delay={idx * 0.05} className={spanClass}>
                <article className="group glass-surface rounded-2xl overflow-hidden flex flex-col h-full hover:border-blue-500/40 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-950/10">
                  {/* Visual Preview */}
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-900">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06070c]/80 via-[#06070c]/15 to-transparent" />

                    {/* Status & Category Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-950/85 backdrop-blur-md text-slate-100 border border-white/15 shadow-sm">
                        {project.category}
                      </span>

                      {isConcept ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-950/90 backdrop-blur-md text-amber-300 border border-amber-400/45 shadow-sm">
                          <Clock className="w-3 h-3" />
                          Concept &amp; Design Stage
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-950/90 backdrop-blur-md text-emerald-300 border border-emerald-400/45 shadow-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Live App
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.description}
                    </p>

                    {isConcept && (
                      <div className="mt-3 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-800 dark:text-amber-200">
                        <strong>In-Progress Concept:</strong> Currently in system design &amp; architecture stage (not yet deployed).
                      </div>
                    )}

                    {/* Key Features */}
                    <ul className="mt-4 space-y-1.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300">
                      {project.features.slice(0, 4).map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Badges */}
                    <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-1">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:brightness-110 transition-all shadow-sm"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] hover:border-blue-500/50 text-slate-800 dark:text-slate-200 transition-colors"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}

                      {isConcept && (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-amber-500/35 bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-200 transition-colors cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          View Concept Architecture
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Concept Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0d1018] border border-slate-200 dark:border-white/15 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    Concept &amp; Design Stage (In Progress)
                  </span>
                  <h3
                    id="project-modal-title"
                    className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="h-9 w-9 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.architectureNotes && (
                <div className="mt-6 space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                    Planned System Architecture
                  </h4>
                  <div className="space-y-2.5">
                    {selectedProject.architectureNotes.map((note) => (
                      <div
                        key={note}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                      >
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
