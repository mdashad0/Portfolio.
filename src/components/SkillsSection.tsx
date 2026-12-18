"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { TechIcon } from "./TechIcon";

const ACCENT_BORDER: Record<"blue" | "violet" | "cyan", string> = {
  blue: "hover:border-blue-500/40",
  violet: "hover:border-violet-500/40",
  cyan: "hover:border-cyan-500/40",
};

const ACCENT_DOT: Record<"blue" | "violet" | "cyan", string> = {
  blue: "bg-blue-500",
  violet: "bg-violet-500",
  cyan: "bg-cyan-500",
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A versatile stack spanning Full-Stack Web & AI/ML."
          description="Organized across languages, modern frontend and backend frameworks, databases, and machine learning tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal
              key={category.title}
              delay={idx * 0.06}
              className={
                category.title === "AI/ML & Data Science"
                  ? "md:col-span-2 lg:col-span-2"
                  : ""
              }
            >
              <div
                className={`glass-surface rounded-2xl p-6 h-full transition-all duration-300 ${
                  ACCENT_BORDER[category.accent]
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${ACCENT_DOT[category.accent]}`}
                      />
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400">
                    {category.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -2, scale: 1.02 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200 hover:border-blue-500/40 dark:hover:border-blue-400/40 shadow-xs transition-colors"
                    >
                      <TechIcon iconKey={skill.iconKey} />
                      <span>{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
