"use client";

import React from "react";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in Computer Science Engineering."
        />

        <Reveal>
          <div className="glass-surface rounded-2xl p-6 sm:p-9 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-600/10 blur-3xl"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/12 text-blue-600 dark:text-cyan-300 border border-blue-500/20">
                  <GraduationCap className="w-4 h-4" />
                  {EDUCATION.year}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {EDUCATION.degree}
                </h3>

                <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-300">
                  {EDUCATION.institution}
                </p>

                <p className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  {EDUCATION.location}
                </p>

                <div className="pt-3 flex flex-wrap gap-2">
                  {EDUCATION.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Academic Metrics */}
              <div className="grid grid-cols-2 gap-4 shrink-0 w-full lg:w-auto">
                <div className="rounded-2xl p-4 sm:p-5 bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-center min-w-0 sm:min-w-[140px]">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    CGPA
                  </p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-gradient-accent">
                    {EDUCATION.cgpa}
                  </p>
                </div>

                <div className="rounded-2xl p-4 sm:p-5 bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-center min-w-0 sm:min-w-[140px]">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
                    <Award className="w-3.5 h-3.5 text-violet-500" />
                    JEE Main
                  </p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {EDUCATION.jeePercentile}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Percentile
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
