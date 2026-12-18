"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Eye,
  GitMerge,
  Trophy,
  X,
} from "lucide-react";
import { ACHIEVEMENTS, AchievementItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function AchievementsSection() {
  const [activeItem, setActiveItem] = useState<AchievementItem | null>(null);

  return (
    <section id="achievements" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Achievements & Certifications"
          title="Verified open-source milestones & technical credentials."
          description="Recognition across competitive open-source programs alongside full-stack and AI/ML certifications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon =
              item.id === "apertre-3"
                ? Trophy
                : item.category === "Open Source"
                ? GitMerge
                : Award;

            return (
              <Reveal key={item.id} delay={idx * 0.07}>
                <div className="glass-surface rounded-2xl p-6 h-full flex flex-col justify-between hover:border-violet-500/40 transition-colors">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-blue-500/25 text-blue-600 dark:text-cyan-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/12 text-violet-700 dark:text-violet-300 border border-violet-500/25">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {item.issuerOrProgram}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Preview Credential Details
                    </button>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      >
                        GitHub
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Credential Preview Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0d1018] border border-slate-200 dark:border-white/15 p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-600 dark:text-cyan-300 border border-blue-500/25 mb-2">
                    {activeItem.category} &bull; {activeItem.badge}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="text-xl font-bold text-slate-900 dark:text-white"
                  >
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {activeItem.issuerOrProgram}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close credential preview"
                  className="h-9 w-9 rounded-xl border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeItem.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-200 dark:border-white/10 pt-4">
                {activeItem.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
