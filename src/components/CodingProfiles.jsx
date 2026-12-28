import React, { useMemo, useState } from "react";
import { SOCIAL_LINKS } from "../data/profile";
import { ExternalIcon, GitHubIcon } from "./Icons";

function seeded(seed) {
  let s = seed % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const GH_ORDER = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
const LC_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS_ARR = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const LC_PRESETS = {
  "2026": { total: 760, active: 117, streak: 36, seed: 7602026 },
  "2025": { total: 542, active: 94, streak: 24, seed: 5422025 },
};

export default function CodingProfiles() {
  const [lcYear, setLcYear] = useState("2026");
  const [tip, setTip] = useState({ show: false, text: "", x: 0, y: 0 });

  const ghData = useMemo(() => {
    const rng = seeded(20261226);
    const months = [];
    const cells = [];
    for (let c = 0; c < 52; c++) {
      const m = Math.floor((c * 12) / 52);
      const pm = c === 0 ? -1 : Math.floor(((c - 1) * 12) / 52);
      months.push(m !== pm ? GH_ORDER[m] : "");
      const mName = GH_ORDER[m];
      for (let r = 0; r < 7; r++) {
        const v = rng();
        const lv = v < 0.35 ? 0 : v < 0.58 ? 1 : v < 0.78 ? 2 : v < 0.91 ? 3 : 4;
        const cnt = lv === 0 ? 0 : lv * 2 + Math.floor(rng() * 3);
        cells.push({
          key: `${c}-${r}`,
          lv,
          label: `${cnt} contributions on ${mName} ${((c * 7 + r) % 28) + 1}`,
        });
      }
    }
    return { months, cells };
  }, []);

  const lcPreset = LC_PRESETS[lcYear] || LC_PRESETS["2026"];
  const lcData = useMemo(() => {
    const rng = seeded(lcPreset.seed);
    return LC_MONTHS.map((m, mi) => {
      const days = [];
      for (let d = 1; d <= DAYS_ARR[mi]; d++) {
        const v = rng();
        const lv = v < 0.6 ? 0 : v < 0.75 ? 1 : v < 0.87 ? 2 : v < 0.95 ? 3 : 4;
        const subs = lv === 0 ? 0 : lv * 2 + Math.floor(rng() * 3);
        days.push({
          key: `${m}-${d}`,
          lv,
          label: `${subs} submissions on ${m} ${d}, ${lcYear}`,
        });
      }
      return { month: m, days };
    });
  }, [lcYear, lcPreset.seed]);

  const showTip = (e, text) => setTip({ show: true, text, x: e.clientX, y: e.clientY - 6 });
  const hideTip = () => setTip((t) => ({ ...t, show: false }));

  return (
    <section
      id="coding-profiles"
      className="fade-section py-16 md:py-20 px-6 md:px-12 border-t"
      style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}
    >
      <div className="max-w-7xl mx-auto section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              04 · CODING PROFILES
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight" style={{ color: "var(--text-primary)" }}>
              Where I code &amp; compete.
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-md md:text-right" style={{ color: "var(--text-secondary)" }}>
            Consistent problem solving, open-source engineering, and daily development activity.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* GitHub Card */}
          <article
            className="w-full overflow-hidden rounded-3xl p-6 sm:p-7 border flex flex-col gap-5 transition-all duration-300"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b" style={{ borderColor: "var(--border-card)" }}>
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(163, 230, 53, 0.12)", color: "var(--accent)" }}>
                  <GitHubIcon className="w-6 h-6 shrink-0" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight" style={{ color: "var(--text-primary)" }}>
                      GitHub
                    </h3>
                    <span className="font-mono-label text-xs" style={{ color: "var(--accent)" }}>
                      @iamabhinav27
                    </span>
                  </div>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Open-source repositories, systems code, and full-stack builds.
                  </p>
                </div>
              </div>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border font-display font-semibold text-xs sm:text-sm transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                View Profile
                <ExternalIcon />
              </a>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border p-4 sm:p-5" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="text-sm sm:text-base font-medium m-0" style={{ color: "var(--text-primary)" }}>
                  <span className="font-bold">1,245</span> contributions in the last year
                </p>
                <span className="font-mono-label text-[11px]" style={{ color: "var(--text-secondary)" }}>
                  Contribution settings ▾
                </span>
              </div>
              <div className="w-full overflow-x-auto pb-2">
                <div className="inline-flex flex-col gap-1.5 min-w-max">
                  <div className="grid font-mono-label text-[10px] pl-8" style={{ gridTemplateColumns: "repeat(52, 11px)", gap: "3px", color: "var(--text-secondary)" }}>
                    {ghData.months.map((m, i) => (
                      <span key={i}>{m}</span>
                    ))}
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="flex flex-col justify-between font-mono-label text-[10px] h-[95px] py-[2px] w-6 shrink-0" style={{ color: "var(--text-secondary)" }}>
                      <span />
                      <span>Mon</span>
                      <span />
                      <span>Wed</span>
                      <span />
                      <span>Fri</span>
                      <span />
                    </div>
                    <div className="grid grid-flow-col gap-[3px]" style={{ gridTemplateRows: "repeat(7, 11px)" }}>
                      {ghData.cells.map((c) => (
                        <span
                          key={c.key}
                          className={`hm-cell hm-l${c.lv}`}
                          onMouseEnter={(e) => showTip(e, c.label)}
                          onMouseMove={(e) => showTip(e, c.label)}
                          onMouseLeave={hideTip}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 mt-3 font-mono-label text-[11px]" style={{ color: "var(--text-secondary)" }}>
                <span>Less</span>
                <span className="flex items-center gap-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((lv) => (
                    <span key={lv} className={`hm-cell hm-l${lv}`} style={{ cursor: "default" }} />
                  ))}
                </span>
                <span>More</span>
              </div>
            </div>
          </article>

          {/* LeetCode Card */}
          <article
            className="w-full overflow-hidden rounded-3xl p-6 sm:p-7 border flex flex-col gap-5 transition-all duration-300"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b" style={{ borderColor: "var(--border-card)" }}>
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(163, 230, 53, 0.12)", color: "var(--accent)" }}>
                  <svg width="24" height="24" className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight" style={{ color: "var(--text-primary)" }}>
                      LeetCode
                    </h3>
                    <span className="font-mono-label text-xs" style={{ color: "var(--accent)" }}>
                      @abhinavsingh002
                    </span>
                  </div>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Data structures, algorithms, and competitive problem-solving.
                  </p>
                </div>
              </div>
              <a
                href={SOCIAL_LINKS.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border font-display font-semibold text-xs sm:text-sm transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                View Profile
                <ExternalIcon />
              </a>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border p-4 sm:p-5" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)" }}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="text-sm sm:text-base" style={{ color: "var(--text-primary)" }}>
                  <span className="font-display font-bold text-xl sm:text-2xl mr-1">{lcPreset.total}</span>
                  <span style={{ color: "var(--text-secondary)" }}>submissions in {lcYear}</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono-label" style={{ color: "var(--text-secondary)" }}>
                  <span>
                    Total active days: <strong style={{ color: "var(--text-primary)" }}>{lcPreset.active}</strong>
                  </span>
                  <span>
                    Max streak: <strong style={{ color: "var(--text-primary)" }}>{lcPreset.streak}</strong>
                  </span>
                </div>
                <div className="relative shrink-0">
                  <select
                    value={lcYear}
                    onChange={(e) => setLcYear(e.target.value)}
                    className="appearance-none rounded-lg border pl-3 pr-7 py-1.5 font-mono-label text-xs font-medium cursor-pointer focus:outline-none"
                    style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)", color: "var(--text-primary)" }}
                  >
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                  </select>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px]" style={{ color: "var(--text-secondary)" }}>
                    ▾
                  </span>
                </div>
              </div>
              <div className="w-full overflow-x-auto pb-2">
                <div className="flex items-start justify-between gap-3.5 min-w-max">
                  {lcData.map((m) => (
                    <div key={m.month} className="flex flex-col items-center gap-2">
                      <div className="grid grid-flow-col gap-[3px]" style={{ gridTemplateRows: "repeat(7, 11px)" }}>
                        {m.days.map((d) => (
                          <span
                            key={d.key}
                            className={`hm-cell hm-l${d.lv}`}
                            onMouseEnter={(e) => showTip(e, d.label)}
                            onMouseMove={(e) => showTip(e, d.label)}
                            onMouseLeave={hideTip}
                          />
                        ))}
                      </div>
                      <span className="font-mono-label text-[10px]" style={{ color: "var(--text-secondary)" }}>
                        {m.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 mt-4 font-mono-label text-[11px]" style={{ color: "var(--text-secondary)" }}>
                <span>Less</span>
                <span className="flex items-center gap-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((lv) => (
                    <span key={lv} className={`hm-cell hm-l${lv}`} style={{ cursor: "default" }} />
                  ))}
                </span>
                <span>More</span>
              </div>
            </div>
          </article>
        </div>

        {/* CodeChef & HackerRank */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <article
            className="rounded-3xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
          >
            <div>
              <span
                className="font-mono-label text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border"
                style={{ backgroundColor: "rgba(163, 230, 53, 0.08)", borderColor: "var(--border-subtle)", color: "var(--accent)" }}
              >
                COMPETITIVE
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl mt-4" style={{ color: "var(--text-primary)" }}>
                CodeChef
              </h3>
              <p className="font-mono-label text-xs mt-1 mb-3" style={{ color: "var(--accent)" }}>
                @iamabhinav27
              </p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                Solved 150+ questions practicing data structures, algorithms, and competitive programming challenges.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--border-card)" }}>
              <span className="font-mono-label text-xs" style={{ color: "var(--text-secondary)" }}>
                Solved 150+ Questions
              </span>
              <a
                href={SOCIAL_LINKS.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display font-semibold text-sm inline-flex items-center gap-1.5"
                style={{ color: "var(--accent)" }}
              >
                View Profile
                <ExternalIcon />
              </a>
            </div>
          </article>

          <article
            className="rounded-3xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
          >
            <div>
              <span
                className="font-mono-label text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border"
                style={{ backgroundColor: "rgba(163, 230, 53, 0.08)", borderColor: "var(--border-subtle)", color: "var(--accent)" }}
              >
                BADGES
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl mt-4" style={{ color: "var(--text-primary)" }}>
                HackerRank
              </h3>
              <p className="font-mono-label text-xs mt-1 mb-3" style={{ color: "var(--accent)" }}>
                @iamabhinav27
              </p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                Skill assessments, core language certifications, and verified coding badges.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--border-card)" }}>
              <span className="font-mono-label text-xs" style={{ color: "var(--text-secondary)" }}>
                Stars &amp; Certificates
              </span>
              <a
                href="#coding-profiles"
                onClick={(e) => e.preventDefault()}
                className="font-display font-semibold text-sm inline-flex items-center gap-1.5"
                style={{ color: "var(--accent)" }}
              >
                View Profile
                <ExternalIcon />
              </a>
            </div>
          </article>
        </div>

        <div
          className={`hm-tooltip ${tip.show ? "show" : ""}`}
          style={{ left: tip.x, top: tip.y }}
          role="tooltip"
          aria-hidden={!tip.show}
        >
          {tip.text}
        </div>
      </div>
    </section>
  );
}

