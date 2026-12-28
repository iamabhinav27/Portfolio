import React from "react";
import { FUTURE_PROJECTS, PROJECTS, RESEARCH_PROJECT } from "../data/projects";
import { ExternalIcon, GitHubIcon } from "./Icons";

export default function Projects() {
  return (
    <section
      id="projects"
      className="fade-section pt-12 md:pt-14 pb-20 md:pb-24 px-6 md:px-12 border-t"
      style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}
    >
      <div className="max-w-7xl mx-auto section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              03 · PROJECTS
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight" style={{ color: "var(--text-primary)" }}>
              Selected work.
            </h2>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex flex-wrap items-center gap-2 font-mono-label text-xs">
              <span className="px-3 py-1 rounded-full border whitespace-nowrap" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--accent)" }}>
                6 Projects
              </span>
              <span className="px-3 py-1 rounded-full border whitespace-nowrap" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--accent)" }}>
                1 Research Project
              </span>
              <span className="px-3 py-1 rounded-full border whitespace-nowrap" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)", color: "var(--text-secondary)" }}>
                2 Future Projects
              </span>
            </div>
            <p className="text-sm sm:text-base max-w-md md:text-right" style={{ color: "var(--text-secondary)" }}>
              A collection of projects exploring software development, machine learning, system design, and algorithms.
            </p>
          </div>
        </div>

        {/* 6 Main Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <article
              key={p.num}
              className="rounded-3xl p-7 border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="font-mono-label text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full whitespace-nowrap"
                    style={{ backgroundColor: "rgba(163, 230, 53, 0.12)", color: "var(--accent)" }}
                  >
                    {p.badge}
                  </span>
                  <span className="font-mono-label text-xs opacity-60" style={{ color: "var(--text-secondary)" }}>
                    {p.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl mb-2.5" style={{ color: "var(--text-primary)" }}>
                  {p.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                  {p.desc}
                </p>
              </div>
              <div className="flex flex-col gap-4 pt-4 border-t" style={{ borderColor: "var(--border-card)" }}>
                <div className="flex flex-wrap gap-2 font-mono-label text-[11px]" style={{ color: "var(--text-secondary)" }}>
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md border whitespace-nowrap" style={{ borderColor: "var(--border-card)" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-outline rounded-full px-4 py-2 border font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <GitHubIcon />
                    GitHub
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill-solid rounded-full px-4 py-2 font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      Live
                      <ExternalIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Research Project */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase whitespace-nowrap" style={{ color: "var(--accent)" }}>
              RESEARCH PROJECT · 01
            </p>
            <span className="h-px flex-1" style={{ backgroundColor: "var(--border-card)" }} />
          </div>
          <article
            className="rounded-3xl p-7 sm:p-8 border transition-all duration-300 hover:-translate-y-1 flex flex-col gap-6"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono-label text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full whitespace-nowrap"
                    style={{ backgroundColor: "rgba(163, 230, 53, 0.12)", color: "var(--accent)" }}
                  >
                    {RESEARCH_PROJECT.badge}
                  </span>
                  <span className="font-mono-label text-xs opacity-60" style={{ color: "var(--text-secondary)" }}>
                    {RESEARCH_PROJECT.num}
                  </span>
                </div>
                <span className="font-mono-label text-[11px] whitespace-nowrap" style={{ color: "var(--text-secondary)" }}>
                  {RESEARCH_PROJECT.venue}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-2" style={{ color: "var(--text-primary)" }}>
                {RESEARCH_PROJECT.title}
              </h3>
              <p className="font-display font-medium text-sm sm:text-base mb-4" style={{ color: "var(--accent)" }}>
                {RESEARCH_PROJECT.subtitle}
              </p>
              <p className="text-sm sm:text-base leading-relaxed max-w-4xl" style={{ color: "var(--text-secondary)" }}>
                {RESEARCH_PROJECT.desc}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t" style={{ borderColor: "var(--border-card)" }}>
              <div className="flex flex-wrap gap-2 font-mono-label text-[11px]" style={{ color: "var(--text-secondary)" }}>
                {RESEARCH_PROJECT.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-md border whitespace-nowrap" style={{ borderColor: "var(--border-card)" }}>
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono-label text-xs whitespace-nowrap shrink-0" style={{ color: "var(--accent)" }}>
                {RESEARCH_PROJECT.status}
              </span>
            </div>
          </article>
        </div>

        {/* Future Projects */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase whitespace-nowrap" style={{ color: "var(--accent)" }}>
              FUTURE PROJECTS · 02
            </p>
            <span className="h-px flex-1" style={{ backgroundColor: "var(--border-card)" }} />
          </div>
          <div className="flex flex-col gap-6">
            {FUTURE_PROJECTS.map((fp) => (
              <article
                key={fp.num}
                className="rounded-3xl p-7 border border-dashed transition-all duration-300 hover:-translate-y-1 flex flex-col md:flex-row md:items-center justify-between gap-6"
                style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="font-mono-label text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full whitespace-nowrap"
                      style={{ backgroundColor: "rgba(163, 230, 53, 0.12)", color: "var(--accent)" }}
                    >
                      {fp.badge}
                    </span>
                    <span className="font-mono-label text-xs opacity-60" style={{ color: "var(--text-secondary)" }}>
                      {fp.num}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl mb-2" style={{ color: "var(--text-primary)" }}>
                    {fp.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {fp.desc}
                  </p>
                </div>
                <div className="flex flex-col sm:items-end gap-3 shrink-0 md:max-w-sm">
                  <div className="flex flex-wrap sm:justify-end gap-2 font-mono-label text-[11px]" style={{ color: "var(--text-secondary)" }}>
                    {fp.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md border whitespace-nowrap" style={{ borderColor: "var(--border-card)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {fp.actionType === "github" ? (
                    <a
                      href={fp.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill-outline rounded-full px-4 py-2 border font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      <GitHubIcon />
                      GitHub
                    </a>
                  ) : (
                    <a
                      href={fp.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill-solid rounded-full px-4 py-2 font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      View Blueprint
                      <ExternalIcon />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

