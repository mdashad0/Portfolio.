"use client";

import React from "react";
import { Briefcase, Calendar, CheckCircle2, GitPullRequest, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on engineering & open-source collaboration."
          description="Practical delivery across full-stack internship responsibilities and global open-source workflows."
        />

        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-violet-500/60 before:to-transparent">
          {EXPERIENCES.map((exp, idx) => {
            const isIntern = exp.type === "Internship";
            const Icon = isIntern ? Briefcase : GitPullRequest;
            return (
              <Reveal key={`${exp.company}-${exp.role}`} delay={idx * 0.1}>
                <div className="relative">
                  {/* Timeline node */}
                  <div className="absolute -left-6 sm:-left-10 top-6 h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-white dark:bg-[#0c0e17] border-2 border-blue-500 flex items-center justify-center shadow-md shadow-blue-500/20">
                    <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                  </div>

                  <div className="glass-surface rounded-2xl p-6 sm:p-8 hover:border-blue-500/35 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                      <div>
                        <div className="inline-flex items-center gap-2 mb-1.5">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-blue-500/12 text-blue-600 dark:text-cyan-300 border border-blue-500/20">
                            {exp.type}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {exp.role}
                        </h3>
                        <p className="text-base font-medium text-blue-600 dark:text-blue-400">
                          {exp.company}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-violet-500" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 border-t border-slate-200/80 dark:border-white/10 pt-4">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
