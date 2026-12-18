"use client";

import React from "react";
import { BookOpen, Briefcase, Code2, Cpu, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const PILLARS = [
  {
    icon: Code2,
    title: "Full-Stack Web Engineering",
    description:
      "Designing responsive Next.js & React frontends backed by scalable Node.js, Express.js, FastAPI, MongoDB, and MySQL architectures.",
    accent: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Cpu,
    title: "Python & Applied AI/ML",
    description:
      "Building foundations in Machine Learning, Deep Learning, Neural Networks, and Computer Vision using TensorFlow, PyTorch, and Scikit-learn.",
    accent: "text-violet-500 bg-violet-500/10 border-violet-500/20",
  },
  {
    icon: BookOpen,
    title: "Problem Solving & Open Source",
    description:
      "Sharpening Data Structures & Algorithms while shipping collaborative fixes through Open Source Connect Global 2026 and Apertre 3.0.",
    accent: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20",
  },
];

const JOURNEY_TIMELINE = [
  {
    period: "Aug 2026 – Oct 2026",
    title: "Full Stack Development Intern",
    subtitle: "SaiKet Systems • Pune (Remote)",
    icon: Briefcase,
  },
  {
    period: "Feb 2026 – Apr 2026",
    title: "Open Source Contributor",
    subtitle: "Open Source Connect Global 2026",
    icon: Code2,
  },
  {
    period: "4th Year • Ongoing",
    title: "B.E. Computer Science Engineering",
    subtitle: "Dhole Patil College of Engineering, Pune (CGPA: 8.23)",
    icon: GraduationCap,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering practical software with full-stack depth and AI curiosity."
          description="Grounded in Computer Science fundamentals, driven by real-world problem solving, and continuously learning across modern web and machine learning stacks."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative + Engineering Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="glass-surface rounded-2xl p-6 sm:p-8 space-y-4">
                {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={idx * 0.08}>
                    <div className="glass-surface rounded-2xl p-5 h-full hover:border-blue-500/35 transition-colors">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent} mb-4`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Integrated Experience & Education Journey Timeline */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="glass-surface rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Journey &amp; Milestones
                  </h3>
                  <span className="text-xs font-mono text-blue-600 dark:text-cyan-400">
                    Timeline
                  </span>
                </div>

                <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-500/60 before:via-violet-500/40 before:to-transparent">
                  {JOURNEY_TIMELINE.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="relative">
                        <span className="absolute -left-6 top-1 h-[19px] w-[19px] rounded-full bg-white dark:bg-[#0c0e17] border-2 border-blue-500 flex items-center justify-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          {item.period}
                        </span>
                        <h4 className="mt-1 font-semibold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                          <Icon className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400">
                          {item.subtitle}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
