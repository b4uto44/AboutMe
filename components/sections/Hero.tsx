"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { profile } from "@/lib/resume";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };

  const item = {
    hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const handleResumeClick = () => {
    if (profile.resumePdfReady) return;
    window.alert(
      "Add your PDF as public/resume-placeholder.pdf and set resumePdfReady to true in lib/resume.ts.",
    );
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-center px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/60 px-3 py-1 font-mono text-xs text-accent-cyan"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Available for senior IC &amp; lead roles
          </motion.div>

          <motion.p variants={item} className="font-mono text-sm text-muted">
            {profile.location}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name.split(" ")[0]}{" "}
            <span className="text-gradient">{profile.name.split(" ").slice(1).join(" ")}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 text-xl font-medium text-foreground/90 sm:text-2xl"
          >
            {profile.title}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-accent-cyan/20 transition hover:opacity-90"
            >
              Get in touch
            </a>
            {profile.resumePdfReady ? (
              <a
                href={profile.resumePdf}
                download
                className="glass glass-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-foreground"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={handleResumeClick}
                className="glass glass-hover inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-foreground"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download résumé
              </button>
            )}
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs text-muted motion-safe:animate-bounce"
          aria-label="Scroll to about section"
        >
          <span className="sr-only">Scroll</span>
          <ArrowDown className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  );
}