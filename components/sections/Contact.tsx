"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, GitBranch, Mail, Network } from "lucide-react";
import { useCallback, useState } from "react";
import { profile, socialLinks } from "@/lib/resume";
import { Section } from "@/components/layout/Section";

const iconMap = {
  github: GitBranch,
  linkedin: Network,
  twitter: Mail,
  mail: Mail,
} as const;

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy email:", profile.email);
    }
  }, []);

  return (
    <button
      type="button"
      onClick={copy}
      className="glass glass-hover inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-accent-cyan" aria-hidden />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden />
          Copy email
        </>
      )}
    </button>
  );
}

export function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="Let's talk about your hardest engineering problems."
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid gap-8 lg:grid-cols-2"
      >
        <div className="glass rounded-2xl p-8">
          <p className="text-sm text-muted">Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 block text-2xl font-medium text-foreground hover:text-accent-cyan"
          >
            {profile.email}
          </a>
          <motion.div layout className="mt-6">
            <CopyEmailButton />
          </motion.div>
          <ul className="mt-8 flex flex-wrap gap-4">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-cyan"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <form
          className="glass rounded-2xl p-8"
          onSubmit={(e) => {
            e.preventDefault();
            window.alert(
              "This form is a UI placeholder. Wire it to Formspree, Resend, or your API when ready.",
            );
          }}
        >
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Quick message
          </p>
          <label className="mt-6 block text-sm text-muted" htmlFor="contact-name">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            className="mt-2 w-full rounded-lg border border-white/10 bg-background/50 px-4 py-2.5 text-foreground placeholder:text-muted/60 focus:border-accent-cyan/50 focus:outline-none"
            placeholder="Your name"
          />
          <label className="mt-4 block text-sm text-muted" htmlFor="contact-email">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-lg border border-white/10 bg-background/50 px-4 py-2.5 text-foreground placeholder:text-muted/60 focus:border-accent-cyan/50 focus:outline-none"
            placeholder="you@company.com"
          />
          <label className="mt-4 block text-sm text-muted" htmlFor="contact-message">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-background/50 px-4 py-2.5 text-foreground placeholder:text-muted/60 focus:border-accent-cyan/50 focus:outline-none"
            placeholder="What are you building?"
          />
          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-gradient-to-r from-accent-cyan to-accent-violet py-3 text-sm font-semibold text-background transition hover:opacity-90"
          >
            Send message
          </button>
        </form>
      </motion.div>
    </Section>
  );
}