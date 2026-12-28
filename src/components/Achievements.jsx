import React from "react";
import { ACHIEVEMENTS } from "../data/achievements";
import { ExternalIcon } from "./Icons";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="fade-section border-t py-20 md:py-24 px-6 md:px-12"
      style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}
    >
      <div className="max-w-7xl mx-auto section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              06 · ACHIEVEMENTS
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight" style={{ color: "var(--text-primary)" }}>
              Milestones &amp; recognition.
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-md md:text-right" style={{ color: "var(--text-secondary)" }}>
            Peer-reviewed research and verified technical certifications in Java, MongoDB, and Google Cloud AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl p-6 border flex flex-col justify-between gap-4"
              style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
            >
              <div>
                <span
                  className="font-mono-label text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--accent)" }}
                >
                  {item.badge}
                </span>
                <h3 className="font-display font-bold text-xl mt-4" style={{ color: "var(--text-primary)" }}>
                  {item.title}
                </h3>
                <p className="font-mono-label text-xs mt-1.5 mb-3" style={{ color: "var(--accent)" }}>
                  {item.meta}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {item.desc}
                </p>
              </div>
              {item.link ? (
                <div className="pt-4 border-t flex items-center justify-between" style={{ borderColor: "var(--border-card)" }}>
                  <span className="font-mono-label text-xs" style={{ color: "var(--text-secondary)" }}>
                    {item.footerLeft}
                  </span>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-outline rounded-full px-4 py-1.5 border text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    {item.linkText}
                    <ExternalIcon className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              ) : (
                <span className="font-mono-label text-xs pt-4 border-t" style={{ borderColor: "var(--border-card)", color: "var(--text-secondary)" }}>
                  {item.footerLeft}
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

