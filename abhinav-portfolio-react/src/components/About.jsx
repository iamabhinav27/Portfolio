import React from "react";
import CodeCard from "./CodeCard";

export default function About() {
  return (
    <section id="about" className="fade-section pt-20 md:pt-24 pb-12 md:pb-14 px-6 md:px-12" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              02 · ABOUT ME
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
              Building things that matter.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
              I&apos;m a Computer Science student at <strong style={{ color: "var(--text-primary)" }}>SRM University-AP</strong> focused on crafting clean, reliable software — from full-stack web apps and cloud computing tools to desktop reservation systems and explainable machine learning research.
            </p>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              I enjoy solving challenging problems, experimenting with ideas, collaborating with others, and continuously improving my skills. I&apos;ve also participated in hackathons and worked on research and development projects that have helped me grow as both a developer and problem-solver.
            </p>
          </div>

          {/* Resume Card */}
          <div
            className="mt-10 rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: "rgba(163, 230, 53, 0.12)", color: "var(--accent)" }}
              >
                <svg width="20" height="20" className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 2v6h6" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 13H8m8 4H8m2-8H8" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="font-display font-semibold text-sm sm:text-base leading-tight" style={{ color: "var(--text-primary)" }}>
                  Resume
                </p>
                <p className="font-mono-label text-xs mt-1 truncate" style={{ color: "var(--text-secondary)" }}>
                  Abhinav_Resume.pdf · Updated 2026
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="#about"
                onClick={(e) => e.preventDefault()}
                className="btn-pill-outline rounded-full px-4 py-2 border font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <svg width="16" height="16" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                See Resume
              </a>
              <a
                href="#about"
                onClick={(e) => e.preventDefault()}
                className="btn-pill-solid rounded-full px-4 py-2 font-display font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <svg width="16" height="16" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 10l5 5 5-5" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15V3" />
                </svg>
                Download PDF
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: about_abhinav.js */}
        <CodeCard />
      </div>
    </section>
  );
}
