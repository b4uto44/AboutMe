import { profile } from "@/lib/resume";

export function Footer() {
  // Static year avoids unstable `Date` during Next.js static prerender with Cache Components.
  const year = 2026;

  return (
    <footer className="border-t border-white/5 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center text-sm text-muted sm:flex-row sm:text-left">
        <p>
          © {year} {profile.name}. Crafted for builders.
        </p>
        <p className="font-mono text-xs">
          Next.js · TypeScript · Tailwind · Framer Motion
        </p>
      </div>
    </footer>
  );
}