export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(color-mix(in srgb, #22d3ee 12%, transparent) 1px, transparent 1px),
            linear-gradient(90deg, color-mix(in srgb, #22d3ee 12%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
        }}
      />
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent-cyan/20 blur-[120px] motion-safe:animate-pulse" />
      <div
        className="absolute -right-24 bottom-32 h-[28rem] w-[28rem] rounded-full bg-accent-violet/15 blur-[130px] motion-safe:animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}