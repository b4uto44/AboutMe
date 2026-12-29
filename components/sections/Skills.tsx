"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "@/lib/resume";
import { Section } from "@/components/layout/Section";

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Tools and practices I reach for to deliver durable software."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.05, duration: 0.4 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="font-mono text-sm uppercase tracking-wider text-accent-violet">
              {group.category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <span className="skill-pill inline-block rounded-lg bg-surface/80 px-3 py-1.5 text-sm text-foreground/90">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}