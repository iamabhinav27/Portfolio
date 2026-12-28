import React from "react";

const GAME_STACK = ["Three.js", "React Three Fiber", "React 19", "TypeScript", "Vite"];

export default function TryGame() {
  return (
    <section
      id="try-game"
      className="fade-section border-t py-14 md:py-20 px-6 md:px-12"
      style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}
    >
      <div className="max-w-7xl mx-auto section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              09 · TRY GAME
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight" style={{ color: "var(--text-primary)" }}>
              Take a break.
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-md md:text-right" style={{ color: "var(--text-secondary)" }}>
            Challenge the bot in the built-in <strong className="font-semibold" style={{ color: "var(--text-primary)" }}>RACE AGAINST ABHINAV</strong> 3D car racing game.
          </p>
        </div>

        <div
          className="rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border-card)" }}
        >
          <div className="max-w-3xl">
            <h3 className="font-display font-bold text-xl sm:text-2xl mb-2" style={{ color: "var(--text-primary)" }}>
              Race Against Abhinav
            </h3>
            <p className="text-sm sm:text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              A browser-based 3D car racing game featuring a custom 5 km Alpine Pass circuit and real-time vehicle handling. Race head-to-head against the Abhinav AI bot through dynamic trackside scenery directly in the browser.
            </p>
            <div className="flex flex-wrap gap-2 font-mono-label text-[11px]" style={{ color: "var(--text-secondary)" }}>
              <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--border-card)" }}>Arrow Keys / WASD</span>
              <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--border-card)" }}>5 km Alpine Pass</span>
              <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--border-card)" }}>3D Car Racing</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="font-mono-label text-[10px] tracking-[0.16em] uppercase mr-1" style={{ color: "var(--accent)" }}>
                Tech Stack
              </span>
              {GAME_STACK.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-label text-[11px] px-2.5 py-1 rounded-md border"
                  style={{ borderColor: "var(--border-card)", color: "var(--text-primary)", backgroundColor: "var(--bg-primary)" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <a
            href="./race/index.html"
            className="btn-pill-solid shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-display font-semibold text-sm whitespace-nowrap transition-transform duration-300 hover:-translate-y-0.5"
          >
            Play Race Against Abhinav →
          </a>
        </div>
      </div>
    </section>
  );
}
