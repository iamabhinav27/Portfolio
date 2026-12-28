import React, { useEffect, useRef, useState } from "react";

export default function RaceGameModal({ isOpen, theme, onClose }) {
  const canvasRef = useRef(null);
  const [night, setNight] = useState(theme === "dark");
  const [showOverlay, setShowOverlay] = useState(true);
  const [modalTitle, setModalTitle] = useState("THE MOUNTAIN RUN");
  const [hud, setHud] = useState({ speed: 0, distance: 0, rival: 0, pos: "P2" });

  const stateRef = useRef({
    active: false,
    keys: {},
    player: { d: 0, s: 0, lane: 0, j: 0, jv: 0 },
    rival: { d: 0, s: 148, lane: 0 },
    obstacles: [],
    lastT: 0,
    rafId: null,
  });

  const drawFrame = (isNight = night) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const { player, rival, obstacles } = stateRef.current;
    const W = canvas.width;
    const H = canvas.height;

    ctx.fillStyle = isNight ? "#0e1d2c" : "#80c2e2";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = isNight ? "#1b342b" : "#4f844c";
    ctx.fillRect(0, 290, W, H - 290);

    for (let y = 290; y < H; y += 4) {
      const p = (y - 290) / (H - 290);
      const rw = 90 + p * 540;
      const cx = W / 2 + Math.sin(player.d * 0.002 + y * 0.008) * 70;
      ctx.fillStyle = isNight ? "#374247" : "#555c59";
      ctx.fillRect(cx - rw / 2, y, rw, 5);
      if (Math.floor(y / 24) % 2 === 0) {
        ctx.fillStyle = "#e8dfc8";
        ctx.fillRect(cx - 2, y, 4, 4);
      }
    }

    obstacles.forEach((o) => {
      const delta = o.d - player.d;
      if (delta < 0 || delta > 850) return;
      const p = delta / 850;
      const y = H - p * 240;
      const sz = 8 + (1 - p) * 24;
      const cx = W / 2 + Math.sin(player.d * 0.002 + y * 0.008) * 70;
      ctx.fillStyle = "#8a6240";
      ctx.fillRect(cx + o.lane * 160 - sz / 2, y - sz / 2, sz, sz * 0.65);
    });

    const rx = W / 2 + rival.lane * 90;
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(rx, 390, 14, 0, Math.PI * 2);
    ctx.fill();

    const px = W / 2 + player.lane * 140;
    ctx.fillStyle = "#a3e635";
    ctx.beginPath();
    ctx.arc(px, 480 - player.j * 45, 20, 0, Math.PI * 2);
    ctx.fill();
  };

  const resetRace = (isNight = night) => {
    const s = stateRef.current;
    if (s.rafId) cancelAnimationFrame(s.rafId);
    s.active = false;
    s.keys = {};
    s.player = { d: 0, s: 0, lane: 0, j: 0, jv: 0 };
    s.rival = { d: 0, s: 148, lane: 0 };
    s.obstacles = Array.from({ length: 38 }, (_, i) => ({
      d: 220 + i * 125,
      lane: Math.random() * 1.4 - 0.7,
    }));
    setHud({ speed: 0, distance: 0, rival: 0, pos: "P2" });
    setModalTitle("THE MOUNTAIN RUN");
    setShowOverlay(true);
    drawFrame(isNight);
  };

  const loop = (now) => {
    const s = stateRef.current;
    if (!s.active) return;
    const dt = Math.min(0.04, (now - s.lastT) / 1000 || 0.016);
    s.lastT = now;

    s.player.s = Math.max(0, Math.min(220, s.player.s + (s.keys.gas ? 140 : -35) * dt));
    s.player.lane = Math.max(-1, Math.min(1, s.player.lane + ((s.keys.right ? 1 : 0) - (s.keys.left ? 1 : 0)) * dt * 1.8));
    if (s.player.j > 0 || s.player.jv > 0) {
      s.player.j += s.player.jv * dt;
      s.player.jv -= 14 * dt;
      if (s.player.j < 0) {
        s.player.j = 0;
        s.player.jv = 0;
      }
    }
    s.player.d += s.player.s * dt * 0.85;
    s.rival.d += s.rival.s * dt * 0.85;

    setHud({
      speed: Math.round(s.player.s),
      distance: Math.floor(s.player.d),
      rival: Math.floor(s.rival.d),
      pos: s.player.d >= s.rival.d ? "P1" : "P2",
    });

    if (s.player.d >= 5000 || s.rival.d >= 5000) {
      s.active = false;
      setModalTitle(s.player.d >= s.rival.d ? "YOU WON! 🏆" : "BOT WINS 🏁");
      setShowOverlay(true);
      drawFrame();
      return;
    }
    drawFrame();
    s.rafId = requestAnimationFrame(loop);
  };

  const startRace = () => {
    const s = stateRef.current;
    s.active = true;
    s.lastT = performance.now();
    setShowOverlay(false);
    s.rafId = requestAnimationFrame(loop);
  };

  useEffect(() => {
    if (!isOpen) return;
    const isDark = theme === "dark";
    setNight(isDark);
    resetRace(isDark);

    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (k === "escape") onClose();
      if (k === "a" || k === "arrowleft") stateRef.current.keys.left = true;
      if (k === "d" || k === "arrowright") stateRef.current.keys.right = true;
      if (k === "w" || k === "arrowup") stateRef.current.keys.gas = true;
      if (k === " " && stateRef.current.player.j === 0) {
        e.preventDefault();
        stateRef.current.player.jv = 5.5;
      }
    };
    const onKeyUp = (e) => {
      const k = e.key.toLowerCase();
      if (k === "a" || k === "arrowleft") stateRef.current.keys.left = false;
      if (k === "d" || k === "arrowright") stateRef.current.keys.right = false;
      if (k === "w" || k === "arrowup") stateRef.current.keys.gas = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId);
    };
  }, [isOpen, theme]);

  useEffect(() => {
    if (isOpen) drawFrame(night);
  }, [night, isOpen]);

  if (!isOpen) return null;

  const setKey = (k, v) => {
    stateRef.current.keys[k] = v;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md" role="dialog" aria-modal="true">
      <div className="w-full max-w-5xl max-h-[94vh] overflow-y-auto rounded-2xl border p-4 sm:p-5 shadow-2xl" style={{ background: "#0d191e", borderColor: "#344b50", color: "#eff8ed" }}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <div className="text-[10px] tracking-[0.22em] font-black text-[#a9c1b9]">THE ALPINE MOTORSPORT SERIES</div>
            <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight m-0">
              RACE WITH <span style={{ color: "#a5e83d" }}>ABHINAV</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNight((n) => !n)}
              className="px-3 py-2 rounded-lg text-xs font-extrabold border border-[#4c6469] bg-[#233b43] text-[#eff8ed] cursor-pointer"
            >
              {night ? "🌙 NIGHT" : "☀️ DAY"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-lg text-xs font-extrabold border border-[#4c6469] bg-[#1b2e35] text-[#eff8ed] hover:bg-[#2a454f] cursor-pointer"
            >
              ✕ CLOSE
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#344b50] bg-[#172a31] shadow-xl">
          <div className="px-4 py-2.5 flex flex-wrap justify-between gap-3 bg-[#172a31]">
            <div className="text-[10px] text-[#a9c1b9] tracking-widest">
              SPEED
              <b className="block text-[#f1ffdf] text-lg">
                {hud.speed} <small>KM/H</small>
              </b>
            </div>
            <div className="text-[10px] text-[#a9c1b9] tracking-widest">
              DISTANCE
              <b className="block text-[#f1ffdf] text-lg">
                {hud.distance}
                <small> / 5,000 M</small>
              </b>
            </div>
            <div className="text-[10px] text-[#a9c1b9] tracking-widest">
              RIVAL
              <b className="block text-[#f1ffdf] text-lg">
                {hud.rival}
                <small> M</small>
              </b>
            </div>
            <div className="text-[10px] text-[#a9c1b9] tracking-widest">
              POSITION
              <b className="block text-[#f1ffdf] text-lg">{hud.pos}</b>
            </div>
          </div>

          <div className="relative bg-[#253d43]">
            <canvas ref={canvasRef} width="1000" height="540" className="w-full h-auto block touch-none" />
            {showOverlay && (
              <div className="absolute inset-0 flex items-center justify-center p-4" style={{ background: "linear-gradient(90deg,#07141bd9,#07141b70)" }}>
                <div className="w-full max-w-md bg-[#10242bef] border border-[#71877c] rounded-2xl p-6 text-center shadow-2xl">
                  <div className="text-4xl">🏍️</div>
                  <h3 className="font-display font-bold text-3xl my-2.5">{modalTitle}</h3>
                  <p className="text-xs sm:text-sm text-[#c1d2c8] leading-relaxed mb-4">
                    Race against Abhinav Bot across 5 km. Use Arrow keys or WASD, Space to jump.
                  </p>
                  <button
                    type="button"
                    onClick={startRace}
                    className="w-full py-3 rounded-xl font-extrabold text-xs bg-[#a5e83d] text-[#17230e] cursor-pointer"
                  >
                    START RACE →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <button
            type="button"
            onPointerDown={() => setKey("left", true)}
            onPointerUp={() => setKey("left", false)}
            onPointerLeave={() => setKey("left", false)}
            className="flex-1 min-w-[68px] py-2.5 rounded-lg text-xs font-extrabold border border-[#4c6469] bg-[#233b43] text-[#eff8ed] select-none touch-none"
          >
            ◀ LEFT
          </button>
          <button
            type="button"
            onPointerDown={() => setKey("right", true)}
            onPointerUp={() => setKey("right", false)}
            onPointerLeave={() => setKey("right", false)}
            className="flex-1 min-w-[68px] py-2.5 rounded-lg text-xs font-extrabold border border-[#4c6469] bg-[#233b43] text-[#eff8ed] select-none touch-none"
          >
            RIGHT ▶
          </button>
          <button
            type="button"
            onPointerDown={() => setKey("gas", true)}
            onPointerUp={() => setKey("gas", false)}
            onPointerLeave={() => setKey("gas", false)}
            className="flex-1 min-w-[68px] py-2.5 rounded-lg text-xs font-extrabold border border-[#4c6469] bg-[#233b43] text-[#eff8ed] select-none touch-none"
          >
            GAS ▲
          </button>
          <button
            type="button"
            onPointerDown={() => {
              if (stateRef.current.player.j === 0) stateRef.current.player.jv = 5.5;
            }}
            className="flex-1 min-w-[68px] py-2.5 rounded-lg text-xs font-extrabold border border-[#4c6469] bg-[#233b43] text-[#eff8ed] select-none touch-none"
          >
            JUMP ⤴
          </button>
          <button
            type="button"
            onClick={() => resetRace(night)}
            className="py-2.5 px-4 rounded-lg text-xs font-extrabold border border-[#4c6469] bg-[#233b43] text-[#eff8ed] cursor-pointer"
          >
            ↻
          </button>
        </div>
      </div>
    </div>
  );
}
