"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import { projects } from "@/lib/resume";
import { Section } from "@/components/layout/Section";

export function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="projects"
      title="Featured work"
      subtitle="Selected builds — swap in your repos and case studies."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, i) => (
          <motion.article
            key={project.name}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            className="glass glass-hover group flex flex-col rounded-2xl p-6"
          >
            <div className="mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet transition-all group-hover:w-20" />
            <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded border border-white/10 px-2 py-0.5 font-mono text-xs text-accent-cyan/90"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-4">
              <a
                href={project.href}
                className="inline-flex items-center gap-1 text-sm text-foreground hover:text-accent-cyan"
              >
                Live <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
              {project.repo ? (
                <a
                  href={project.repo}
                  className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
                >
                  Code <GitBranch className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}