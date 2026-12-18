"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  const [focusIndex, setFocusIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingFocus.length);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[min(90vh,820px)] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle animated background glow & precision engineering grid */}
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]" />
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.28, 0.42, 0.28],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1.05, 0.96, 1.05],
          opacity: [0.22, 0.35, 0.22],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-24 right-1/5 h-[360px] w-[360px] rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 h-[220px] w-[520px] rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {PERSONAL_INFO.availability}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                Pune, India
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="space-y-3"
            >
              <p className="text-base sm:text-lg font-semibold text-blue-600 dark:text-cyan-400 tracking-wide">
                Hi, I&apos;m {PERSONAL_INFO.name}
              </p>

              <h1 className="text-4xl sm:text-5xl xl:text-[3.4rem] font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                {PERSONAL_INFO.heroHeadlinePrefix}{" "}
                <span className="text-gradient-accent">
                  {PERSONAL_INFO.heroHeadlineAccent}
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="space-y-3"
            >
              <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200">
                {PERSONAL_INFO.title}
              </p>

              {/* Animated focus ticker */}
              <div className="flex items-center gap-2.5 text-sm font-mono text-slate-600 dark:text-slate-400 min-h-[24px] min-w-0">
                <Sparkles className="w-4 h-4 text-violet-500 shrink-0" />
                <span className="text-slate-400 dark:text-slate-500 shrink-0">Focus:</span>
                <div className="relative overflow-hidden h-6 flex-1 min-w-0">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={focusIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="block text-slate-800 dark:text-slate-200 truncate"
                    >
                      {PERSONAL_INFO.rotatingFocus[focusIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-base sm:text-[17px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl"
            >
              {PERSONAL_INFO.intro}
            </motion.p>

            {/* Primary CTAs + Socials */}
            <motion.div
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="pt-2 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-blue-600/25 transition-all"
              >
                View My Projects
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Md_Ashad_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] hover:border-blue-500/50 text-slate-800 dark:text-white transition-all"
              >
                <Download className="w-4 h-4 text-blue-500" />
                Download Resume
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Md Ashad GitHub Profile"
                  className="h-11 w-11 rounded-xl border border-slate-200 dark:border-white/12 bg-white/80 dark:bg-white/[0.04] hover:border-blue-500/50 hover:text-blue-500 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-colors"
                >
                  <GitHubIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Md Ashad LinkedIn Profile"
                  className="h-11 w-11 rounded-xl border border-slate-200 dark:border-white/12 bg-white/80 dark:bg-white/[0.04] hover:border-blue-500/50 hover:text-blue-500 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-colors"
                >
                  <LinkedInIcon className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Profile Visual */}
          <motion.div
            initial={{ opacity: 1, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Ambient gradient ring behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-blue-600/40 via-violet-500/35 to-cyan-400/40 blur-xl opacity-70"
              />

              <div className="relative rounded-[26px] p-2 glass-surface shadow-2xl">
                <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#090b12]">
                  <Image
                    src="/images/profile.png"
                    alt="Md Ashad — Full Stack Developer and AI/ML Enthusiast"
                    fill
                    priority
                    sizes="(max-width: 768px) 340px, 390px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06070c]/90 via-[#06070c]/40 to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-black/55 backdrop-blur-md border border-white/10">
                    <div>
                      <p className="text-xs font-semibold text-white">
                        B.E. CSE &bull; 4th Year
                      </p>
                      <p className="text-[11px] text-slate-300">
                        DPCOE, Pune &bull; CGPA 8.23
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-blue-500/20 text-cyan-300 border border-cyan-400/25">
                      Full Stack &amp; AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
