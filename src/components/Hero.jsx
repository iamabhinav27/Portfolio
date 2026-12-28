import React, { useEffect, useRef } from "react";

export default function Hero() {
  const starsRef = useRef(null);
  const mountainsRef = useRef(null);
  const celestialRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const starsLayer = starsRef.current;
    if (starsLayer && starsLayer.childElementCount === 0) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 55; i++) {
        const s = document.createElement("span");
        s.className = "star";
        const size = (Math.random() * 2 + 1).toFixed(1);
        s.style.width = `${size}px`;
        s.style.height = `${size}px`;
        s.style.top = `${(Math.random() * 54).toFixed(1)}%`;
        s.style.left = `${(Math.random() * 100).toFixed(1)}%`;
        s.style.setProperty("--twinkle-dur", `${(Math.random() * 3 + 2).toFixed(1)}s`);
        s.style.setProperty("--twinkle-delay", `${(Math.random() * 3).toFixed(1)}s`);
        frag.appendChild(s);
      }
      starsLayer.appendChild(frag);
    }
  }, []);

  const handleMouseMove = (e) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    if (mountainsRef.current) {
      mountainsRef.current.style.transform = `translate3d(${nx * -16}px, ${ny * -8}px, 0)`;
    }
    if (celestialRef.current) {
      celestialRef.current.style.transform = `translate3d(${nx * -8}px, ${ny * -5}px, 0)`;
    }
    const clouds = heroRef.current?.querySelectorAll("[data-cloud]") || [];
    clouds.forEach((c) => {
      const r = c.getBoundingClientRect();
      const dx = r.left + r.width / 2 - e.clientX;
      const dy = r.top + r.height / 2 - e.clientY;
      const d = Math.hypot(dx, dy);
      if (d < 240 && d > 1) {
        const f = (1 - d / 240) * (parseFloat(c.dataset.strength) || 40);
        c.style.transform = `translate3d(${((dx / d) * f).toFixed(1)}px, ${((dy / d) * f * 0.5).toFixed(1)}px, 0)`;
      } else {
        c.style.transform = "translate3d(0,0,0)";
      }
    });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="hero-section relative flex items-center overflow-hidden px-6 md:px-12 pt-24 pb-28"
    >
      <div className="sky-layer" aria-hidden="true">
        <div className="sky-night" />
        <div className="sky-day" />
      </div>

      <div ref={starsRef} className="stars-layer" aria-hidden="true" />

      <div ref={celestialRef} className="celestial-stage" aria-hidden="true">
        <div className="sun-orb" />
        <div className="moon-orb">
          <span className="moon-crater" style={{ width: 18, height: 18, top: "22%", left: "24%" }} />
          <span className="moon-crater" style={{ width: 12, height: 12, top: "52%", left: "54%" }} />
          <span className="moon-crater" style={{ width: 8, height: 8, top: "66%", left: "28%" }} />
        </div>
      </div>

      {/* Interactive Clouds */}
      <div className="cloud-layer" aria-hidden="true">
        <div className="cloud-wrapper" data-cloud data-strength="38" style={{ top: "16%", left: "22%", width: 155, "--drift-duration": "48s" }}>
          <div className="cloud-drift">
            <svg width="220" height="90" className="cloud-svg w-full h-auto" viewBox="0 0 220 90">
              <path d="M25,75 Q10,75 10,60 Q10,45 26,44 Q32,20 58,20 Q78,20 88,36 Q98,14 128,14 Q158,14 166,40 Q190,40 198,58 Q205,75 182,75 Z" />
            </svg>
          </div>
        </div>
        <div className="cloud-wrapper" data-cloud data-strength="52" style={{ top: "28%", right: "18%", width: 175, "--drift-duration": "42s" }}>
          <div className="cloud-drift">
            <svg width="220" height="90" className="cloud-svg w-full h-auto" viewBox="0 0 220 90">
              <path d="M25,75 Q10,75 10,60 Q10,45 26,44 Q32,20 58,20 Q78,20 88,36 Q98,14 128,14 Q158,14 166,40 Q190,40 198,58 Q205,75 182,75 Z" />
            </svg>
          </div>
        </div>
        <div className="cloud-wrapper" data-cloud data-strength="45" style={{ top: "34%", left: "12%", width: 145, "--drift-duration": "50s" }}>
          <div className="cloud-drift">
            <svg width="220" height="90" className="cloud-svg w-full h-auto" viewBox="0 0 220 90">
              <path d="M25,75 Q10,75 10,60 Q10,45 26,44 Q32,20 58,20 Q78,20 88,36 Q98,14 128,14 Q158,14 166,40 Q190,40 198,58 Q205,75 182,75 Z" />
            </svg>
          </div>
        </div>
        <div className="cloud-wrapper" data-cloud data-strength="34" style={{ top: "14%", right: "2%", width: 160, "--drift-duration": "46s" }}>
          <div className="cloud-drift">
            <svg width="220" height="90" className="cloud-svg w-full h-auto" viewBox="0 0 220 90">
              <path d="M25,75 Q10,75 10,60 Q10,45 26,44 Q32,20 58,20 Q78,20 88,36 Q98,14 128,14 Q158,14 166,40 Q190,40 198,58 Q205,75 182,75 Z" />
            </svg>
          </div>
        </div>
        <div className="cloud-wrapper" data-cloud data-strength="42" style={{ top: "13%", left: "6%", width: 190, "--drift-duration": "36s" }}>
          <div className="cloud-drift">
            <svg width="220" height="90" className="cloud-svg w-full h-auto" viewBox="0 0 220 90">
              <path d="M25,75 Q10,75 10,60 Q10,45 26,44 Q32,20 58,20 Q78,20 88,36 Q98,14 128,14 Q158,14 166,40 Q190,40 198,58 Q205,75 182,75 Z" />
            </svg>
          </div>
        </div>
        <div className="cloud-wrapper" data-cloud data-strength="56" style={{ top: "21%", left: "36%", width: 165, "--drift-duration": "44s" }}>
          <div className="cloud-drift">
            <svg width="220" height="90" className="cloud-svg w-full h-auto" viewBox="0 0 220 90">
              <path d="M25,75 Q10,75 10,60 Q10,45 26,44 Q32,20 58,20 Q78,20 88,36 Q98,14 128,14 Q158,14 166,40 Q190,40 198,58 Q205,75 182,75 Z" />
            </svg>
          </div>
        </div>
        <div className="cloud-wrapper" data-cloud data-strength="48" style={{ top: "10%", right: "10%", width: 210, "--drift-duration": "40s" }}>
          <div className="cloud-drift">
            <svg width="220" height="90" className="cloud-svg w-full h-auto" viewBox="0 0 220 90">
              <path d="M25,75 Q10,75 10,60 Q10,45 26,44 Q32,20 58,20 Q78,20 88,36 Q98,14 128,14 Q158,14 166,40 Q190,40 198,58 Q205,75 182,75 Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Parallax Mountains */}
      <div ref={mountainsRef} className="mountains-stage" aria-hidden="true">
        <svg className="mountains-svg" width="1440" height="420" viewBox="0 0 1440 420" preserveAspectRatio="none">
          <defs>
            <linearGradient id="meadow-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6fa34f" />
              <stop offset="100%" stopColor="#3c6e34" />
            </linearGradient>
          </defs>
          <path className="mtn-path mtn-far" d="M0,420 L0,250 L180,120 L380,220 L610,95 L840,210 L1080,85 L1290,195 L1440,130 L1440,420 Z" />
          <path className="mtn-path mtn-mid" d="M0,420 L0,285 L220,175 L460,260 L720,145 L970,255 L1210,155 L1440,245 L1440,420 Z" />
          <path className="mtn-path mtn-near" d="M0,420 L0,315 L260,235 L540,305 L820,215 L1120,300 L1440,225 L1440,420 Z" />
          <path className="mtn-path mtn-front" d="M0,420 L0,355 Q360,305 720,350 T1440,335 L1440,420 Z" />
        </svg>
      </div>

      <div className="hero-text-backdrop" aria-hidden="true" />

      {/* Hero Copy */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <p className="hero-eyebrow reveal-up delay-1 font-mono-label text-xs tracking-[0.22em] uppercase mb-4">
            Computer Science · Developer · Builder
          </p>
          <h1 className="hero-title reveal-up delay-2 font-display font-bold leading-[1.04] tracking-tight mb-5">
            Hey, I&apos;m Abhinav.
          </h1>
          <p className="hero-subtitle reveal-up delay-3 leading-relaxed mb-8">
            I build digital experiences, explore new technologies and turn ideas into projects that work in the real world.
          </p>
          <div className="reveal-up delay-4 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-pill-solid inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-semibold text-sm transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore my work
              <svg width="16" height="16" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border font-display font-semibold text-sm transition-transform duration-300 hover:-translate-y-0.5"
              style={{ borderColor: "var(--btn-ghost-border)", color: "var(--hero-text)" }}
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Walking Pixel Character */}
      <div className="character-stage" aria-hidden="true">
        <div className="ground-track" />
        <div className="pixel-walker-track">
          <div className="pixel-walker-flip">
            <div className="pixel-character">
              <div className="torch-ground-glow" />
              <div className="pixel-shadow" />
              <div className="mc-arm back" />
              <div className="mc-leg back" />
              <div className="mc-head">
                <div className="mc-hair" />
                <div className="mc-eye left" />
                <div className="mc-eye right" />
                <div className="mc-glasses">
                  <div className="mc-glasses-temple" />
                  <div className="mc-glasses-lens left" />
                  <div className="mc-glasses-bridge" />
                  <div className="mc-glasses-lens right" />
                </div>
              </div>
              <div className="mc-torso" />
              <div className="mc-leg front" />
              <div className="mc-arm front" />
              <div className="mc-torch-wrap">
                <div className="torch-halo" />
                <div className="mc-torch-stick" />
                <div className="mc-flame-outer" />
                <div className="mc-flame-core" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

