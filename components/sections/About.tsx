"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile, stats } from "@/lib/resume";
import { Section } from "@/components/layout/Section";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="about" title="About me" subtitle="Engineering with clarity, velocity, and empathy.">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="glass rounded-2xl p-8 sm:p-10"
      >
        <p className="text-lg leading-relaxed text-foreground/90">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {profile.domains.map((domain) => (
            <span
              key={domain}
              className="rounded-md border border-accent-violet/30 bg-accent-violet/10 px-3 py-1 text-sm text-accent-violet"
            >
              {domain}
            </span>
          ))}
        </div>
      </motion.div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <motion.li
            key={stat.label}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="glass glass-hover rounded-xl p-6 text-center"
          >
            <p className="text-gradient text-3xl font-bold">{stat.value}</p>
            <p className="mt-2 text-sm text-muted">{stat.label}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}