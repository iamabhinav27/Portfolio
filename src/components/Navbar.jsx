import React, { useEffect, useState } from "react";

export default function Navbar({ theme, onToggleTheme, onOpenRace }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    ["#about", "About"],
    ["#projects", "Projects"],
    ["#coding-profiles", "Coding Profiles"],
    ["#skills", "Skills"],
    ["#achievements", "Achievements"],
    ["#hackathons", "Hackathons"],
    ["#contact", "Contact"],
  ];

  return (
    <header id="navbar" className={`navbar fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 ${scrolled ? "scrolled" : ""}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <a href="#top" className="font-display font-bold tracking-tight text-lg sm:text-xl" style={{ color: "var(--nav-ink)" }}>
          Abhinav<span style={{ color: "var(--accent)" }}>.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: "var(--nav-ink)" }}>
          {navItems.map(([href, label]) => (
            <a key={href} href={href} className="hover:opacity-75 transition-opacity">
              {label}
            </a>
          ))}

          <a
            href="./race/index.html"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-mono-label uppercase tracking-wider transition-all hover:-translate-y-0.5"
            style={{ borderColor: "var(--border-subtle)", color: "var(--accent)", backgroundColor: "var(--nav-pill-bg)" }}
          >
            <span>Race</span>
            <span aria-hidden="true">🏍️</span>
          </a>

                    <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Day/Night theme"
            title={isDark ? (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
) : (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
)}
            className="relative inline-flex h-8 w-16 items-center rounded-full border p-1 cursor-pointer transition-colors duration-300"
            style={{
              backgroundColor: "var(--nav-pill-bg)",
              borderColor: "var(--nav-pill-border)",
            }}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs shadow-md transition-transform duration-300 ${
                isDark
                  ? "translate-x-8 bg-emerald-400 text-slate-950"
                  : "translate-x-0 bg-amber-400 text-slate-950"
              }`}
            >
              {isDark ? (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
) : (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
)}
            </span>
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
                    <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Day/Night theme"
            title={isDark ? "Switch to Day mode" : "Switch to Night mode"}
            className="relative inline-flex h-7 w-14 items-center rounded-full border p-0.5 cursor-pointer transition-colors duration-300"
            style={{
              backgroundColor: "var(--nav-pill-bg)",
              borderColor: "var(--nav-pill-border)",
            }}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full shadow-md transition-transform duration-300 ${
                isDark
                  ? "translate-x-7 bg-emerald-400 text-slate-950"
                  : "translate-x-0 bg-amber-400 text-slate-950"
              }`}
            >
              {isDark ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Open menu"
            className="p-2 rounded-full border cursor-pointer"
            style={{ backgroundColor: "var(--nav-pill-bg)", borderColor: "var(--nav-pill-border)", color: "var(--nav-ink)" }}
          >
            <svg width="20" height="20" className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden mt-3 rounded-2xl border p-4 flex flex-col gap-3 text-sm font-medium shadow-xl"
          style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-card)", color: "var(--text-primary)" }}
        >
          {navItems.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMobileOpen(false)} className="py-1.5">
              {label}
            </a>
          ))}
          <a
            href="./race/index.html"
            onClick={() => setMobileOpen(false)}
            className="text-left py-1.5 font-semibold"
            style={{ color: "var(--accent)" }}
          >
            Play Race Against Abhinav →
          </a>
        </div>
      )}
    </header>
  );
}

