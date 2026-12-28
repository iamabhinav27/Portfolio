import React from "react";
import { HACKATHONS } from "../data/hackathons";
import { ExternalIcon, GitHubIcon } from "./Icons";

export default function Hackathons() {
  return (
    <section
      id="hackathons"
      className="fade-section border-t py-20 md:py-24 px-6 md:px-12"
      style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}
    >
      <div className="max-w-7xl mx-auto section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              07 · HACKATHONS
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight" style={{ color: "var(--text-primary)" }}>
              Building under pressure.
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-md md:text-right" style={{ color: "var(--text-secondary)" }}>
            Competitive engineering, rapid prototyping, and collaborative problem-solving across national and global hackathons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HACKATHONS.map((h) => (
            <article
              key={h.title}
              className={`${h.fullWidth ? "md:col-span-2 " : ""}rounded-2xl p-6 border flex flex-col justify-between gap-5`}
              style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
            >
              <div>
                <span
                  className="font-mono-label text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border"
                  style={{ backgroundColor: "rgba(163, 230, 53, 0.08)", borderColor: "var(--border-subtle)", color: "var(--accent)" }}
                >
                  {h.badge}
                </span>
                <h3 className={`font-display font-bold ${h.fullWidth ? "text-xl sm:text-2xl" : "text-xl"} mt-4`} style={{ color: "var(--text-primary)" }}>
                  {h.title}
                </h3>
                <p className="font-mono-label text-xs mt-1.5 mb-3" style={{ color: "var(--accent)" }}>
                  {h.meta}
                </p>
                <p className={`${h.fullWidth ? "text-sm sm:text-base max-w-4xl" : "text-sm"} leading-relaxed`} style={{ color: "var(--text-secondary)" }}>
                  {h.desc}
                </p>
              </div>
              <div className="pt-4 border-t flex flex-wrap items-center justify-between gap-4" style={{ borderColor: "var(--border-card)" }}>
                <span className="font-mono-label text-xs" style={{ color: "var(--text-secondary)" }}>
                  {h.footerLabel}
                  {h.footerHighlight && <strong style={{ color: "var(--text-primary)" }}>{h.footerHighlight}</strong>}
                </span>
                <a
                  href={h.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-outline rounded-full px-4 py-1.5 text-xs font-medium border inline-flex items-center gap-1.5"
                >
                  {h.isGithub ? <GitHubIcon /> : <ExternalIcon className="w-3 h-3 shrink-0" />}
                  {h.linkText}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

