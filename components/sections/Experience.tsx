"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "@/lib/resume";
import { Section } from "@/components/layout/Section";

export function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Roles where I shipped, scaled, and leveled up teams."
    >
      <ol className="relative space-y-10 border-l border-white/10 pl-8">
        {experiences.map((job, i) => (
          <motion.li
            key={`${job.company}-${job.start}`}
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.06, duration: 0.45 }}
            className="relative"
          >
            <span
              className="absolute -left-[2.125rem] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent-cyan bg-background"
              aria-hidden
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            </span>
            <div className="glass glass-hover rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{job.role}</h3>
                  <p className="mt-1 text-accent-cyan">{job.company}</p>
                </div>
                <p className="font-mono text-sm text-muted">
                  {job.start} — {job.end}
                </p>
              </div>
              <p className="mt-2 text-sm text-muted">{job.location}</p>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/85">
                {job.highlights.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}