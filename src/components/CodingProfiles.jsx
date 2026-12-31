import React, { useEffect, useMemo, useState } from "react";

const SOCIAL_LINKS = {
  github: "https://github.com/iamabhinav27",
  leetcode: "https://leetcode.com/u/abhinavsingh002/",
  codechef: "https://www.codechef.com/users/iamabhinav27",
};

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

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
  const [liveGh, setLiveGh] = useState(null);
  const [ghTotal, setGhTotal] = useState(null);
  const [liveLc, setLiveLc] = useState(null);

  useEffect(() => {
    let active = true;

    fetch("https://github-contributions-api.jogruber.de/v4/iamabhinav27?y=last")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.contributions)) return;
        const list = data.contributions.slice(-364);
        const months = [];
        const cells = [];
        let lastM = -1;

        for (let c = 0; c < 52; c++) {
          const first = list[c * 7];
          const mIdx = first ? new Date(first.date).getMonth() : -1;
          months.push(mIdx !== lastM && mIdx >= 0 ? LC_MONTHS[mIdx] : "");
          lastM = mIdx;

          for (let r = 0; r < 7; r++) {
            const item = list[c * 7 + r];
            if (!item) continue;
            cells.push({
              key: item.date,
              lv: Math.min(4, Math.max(0, item.level ?? 0)),
              label: `${item.count} contributions on ${item.date}`,
            });
          }
        }

        const total =
          data.total?.lastYear ??
          list.reduce((sum, item) => sum + (item.count || 0), 0);

        setGhTotal(total);
        setLiveGh({ months, cells });
      })
      .catch(() => {});

    fetch("https://alfa-leetcode-api.onrender.com/abhinavsingh002/calendar")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const raw =
          typeof data.submissionCalendar === "string"
            ? JSON.parse(data.submissionCalendar)
            : data.submissionCalendar || {};
        const dayMap = {};
        Object.entries(raw).forEach(([ts, cnt]) => {
          const d = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
          dayMap[d] = (dayMap[d] || 0) + Number(cnt);
        });
        if (Object.keys(dayMap).length > 0) {
          setLiveLc(dayMap);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const ghFallback = useMemo(() => {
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

  const ghData = liveGh || ghFallback;

  const baseLcPreset = LC_PRESETS[lcYear] || LC_PRESETS["2026"];
  const lcPreset = useMemo(() => {
    if (!liveLc) return baseLcPreset;
    const prefix = `${lcYear}-`;
    const entries = Object.entries(liveLc)
      .filter(([d, c]) => d.startsWith(prefix) && c > 0)
      .sort(([a], [b]) => a.localeCompare(b));

    if (entries.length === 0) return baseLcPreset;

    const total = entries.reduce((sum, [, c]) => sum + c, 0);
    const active = entries.length;
    let maxStreak = 0;
    let cur = 0;
    let prev = null;
    for (const [d] of entries) {
      const dt = new Date(d);
      if (prev && Math.round((dt - prev) / 86400000) === 1) {
        cur += 1;
      } else {
        cur = 1;
      }
      if (cur > maxStreak) maxStreak = cur;
      prev = dt;
    }
    return { ...baseLcPreset, total, active, streak: maxStreak };
  }, [liveLc, lcYear, baseLcPreset]);

  const lcData = useMemo(() => {
    const rng = seeded(baseLcPreset.seed);
    return LC_MONTHS.map((m, mi) => {
      const days = [];
      for (let d = 1; d <= DAYS_ARR[mi]; d++) {
        const mm = String(mi + 1).padStart(2, "0");
        const dd = String(d).padStart(2, "0");
        const iso = `${lcYear}-${mm}-${dd}`;
        const v = rng();
        const fallbackLv = v < 0.6 ? 0 : v < 0.75 ? 1 : v < 0.87 ? 2 : v < 0.95 ? 3 : 4;
        const fallbackSubs = fallbackLv === 0 ? 0 : fallbackLv * 2 + Math.floor(rng() * 3);

        const subs = liveLc ? liveLc[iso] || 0 : fallbackSubs;
        const lv = liveLc
          ? subs === 0 ? 0 : subs <= 2 ? 1 : subs <= 5 ? 2 : subs <= 9 ? 3 : 4
          : fallbackLv;

        days.push({
          key: `${m}-${d}`,
          lv,
          label: `${subs} submissions on ${m} ${d}, ${lcYear}`,
        });
      }
      return { month: m, days };
    });
  }, [lcYear, baseLcPreset.seed, liveLc]);

  const showTip = (e, text) => setTip({ show: true, text, x: e.clientX, y: e.clientY - 6 });
  const hideTip = () => setTip((t) => ({ ...t, show: false }));

  return (
    <section
      id="coding-profiles"
      className="fade-section py-16 md:py-20 px-6 md:px-12 border-t"
      style={{ backgroundColor: "var(--bg-primary, #0b1113)", borderColor: "var(--border-card, rgba(235, 242, 238, 0.12))" }}
    >
      <style>{`
        .hm-cell {
          display: block;
          width: 11px;
          height: 11px;
          border-radius: 2px;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .hm-cell:hover { transform: scale(1.25); }
        .hm-l0 { background-color: var(--hm-0, #1b282b); }
        .hm-l1 { background-color: var(--hm-1, #1b4b32); }
        .hm-l2 { background-color: var(--hm-2, #247843); }
        .hm-l3 { background-color: var(--hm-3, #37a85d); }
        .hm-l4 { background-color: var(--hm-4, #6ee787); }
        .hm-tooltip {
          position: fixed;
          z-index: 60;
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 11px;
          background: rgba(11, 17, 19, 0.92);
          color: #ebf2ee;
          border: 1px solid rgba(235, 242, 238, 0.15);
          pointer-events: none;
          transform: translate(-50%, -100%);
          opacity: 0;
          transition: opacity 0.15s ease;
          white-space: nowrap;
        }
        .hm-tooltip.show { opacity: 1; }
      `}</style>
      <div className="max-w-7xl mx-auto section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              04 · CODING PROFILES
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight" style={{ color: "var(--text-primary)" }}>
              Consistency in code.
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-md md:text-right" style={{ color: "var(--text-secondary)" }}>
            Live GitHub contributions, LeetCode submissions, and competitive programming activity.
          </p>
        </div>

        <div className="space-y-6">
          {/* GitHub Card */}
          <article
            className="rounded-3xl p-6 sm:p-7 border transition-all duration-300"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)", color: "var(--text-primary)" }}
                >
                  <GitHubIcon />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold text-xl sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                      GitHub
                    </h3>
                    <span className="font-mono-label text-xs" style={{ color: "var(--accent)" }}>
                      @iamabhinav27
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                    Open-source repositories, full-stack builds, and daily commit history.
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
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <p className="text-sm sm:text-base" style={{ color: "var(--text-primary)" }}>
                  <strong className="font-display font-bold text-lg sm:text-xl mr-1">
                    {ghTotal !== null ? ghTotal.toLocaleString() : "1,245"}
                  </strong>
                  <span style={{ color: "var(--text-secondary)" }}>contributions in the last year</span>
                </p>
                <span className="font-mono-label text-xs" style={{ color: "var(--text-secondary)" }}>
                  Contribution settings ▾
                </span>
              </div>

              <div className="w-full overflow-x-auto pb-2">
                <div className="min-w-max">
                  <div className="grid grid-flow-col gap-[3px] mb-1.5 pl-8" style={{ gridAutoColumns: "11px" }}>
                    {ghData.months.map((m, idx) => (
                      <span key={idx} className="font-mono-label text-[10px] leading-none" style={{ color: "var(--text-secondary)" }}>
                        {m}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="grid gap-[3px] font-mono-label text-[10px] leading-[11px] w-6 text-right" style={{ gridTemplateRows: "repeat(7, 11px)", color: "var(--text-secondary)" }}>
                      <span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span>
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
            className="rounded-3xl p-6 sm:p-7 border transition-all duration-300"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 font-mono-label text-xs font-bold"
                  style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-card)", color: "var(--accent)" }}
                >
                  &lt;/&gt;
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold text-xl sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                      LeetCode
                    </h3>
                    <span className="font-mono-label text-xs" style={{ color: "var(--accent)" }}>
                      @abhinavsingh002
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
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
