import React from "react";
import { SKILL_GROUPS } from "../data/skills";
import { SkillIcon } from "./Icons";

export default function Skills() {
  return (
    <section
      id="skills"
      className="fade-section pt-12 md:pt-14 pb-20 md:pb-24 px-6 md:px-12 border-t"
      style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}
    >
      <div className="max-w-7xl mx-auto section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              05 · SKILLS
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight" style={{ color: "var(--text-primary)" }}>
              Tools &amp; technologies.
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-md md:text-right" style={{ color: "var(--text-secondary)" }}>
            Core engineering foundations across languages, software, AI/ML, systems, databases, and DevOps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.title}
              className={`${group.fullWidth ? "md:col-span-2 " : ""}rounded-3xl p-6 border flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1`}
              style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(163, 230, 53, 0.12)", color: "var(--accent)" }}
                  >
                    <SkillIcon type={group.icon} />
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl truncate" style={{ color: "var(--text-primary)" }}>
                    {group.title}
                  </h3>
                </div>
                <span
                  className="font-mono-label text-[11px] px-2.5 py-1 rounded-full border shrink-0 whitespace-nowrap"
                  style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)", color: "var(--accent)" }}
                >
                  {group.count}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 font-mono-label text-xs" style={{ color: "var(--text-secondary)" }}>
                {group.skills.map((skill) => (
                  <span
                    key={`${group.title}-${skill}`}
                    className="px-3 py-1.5 rounded-lg border whitespace-nowrap"
                    style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)", color: "var(--text-primary)" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

