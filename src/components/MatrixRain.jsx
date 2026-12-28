import { useEffect, useRef } from "react";

export default function MatrixRain({ enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const chars = ["0", "1"];
    const fontSize = 16;
    let columns = 0;
    let drops = [];
    let offsetsX = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const handleMouseLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    };
    const handleTouchEnd = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    const isNightMode = () =>
      document.documentElement.getAttribute("data-theme") === "dark";

    const resizeMatrix = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * -40)
      );
      offsetsX = new Array(columns).fill(0);

      ctx.fillStyle = isNightMode() ? "#0b1113" : "#f6f4ee";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    resizeMatrix();
    window.addEventListener("resize", resizeMatrix);

    const drawMatrix = () => {
      if (!enabled) return;

      const night = isNightMode();
      ctx.fillStyle = night
        ? "rgba(11, 17, 19, 0.08)"
        : "rgba(246, 244, 238, 0.10)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      const repelRadius = 120;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const baseX = i * fontSize;
        const y = drops[i] * fontSize;

        let targetOffset = 0;
        if (pointer.active) {
          const dx = baseX - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius && dist > 0.001) {
            const strength = 1 - dist / repelRadius;
            targetOffset = Math.sign(dx || 1) * strength * 58;
          }
        }

        offsetsX[i] += (targetOffset - offsetsX[i]) * 0.22;
        const x = baseX + offsetsX[i];

        ctx.fillStyle = night ? "#6ee787" : "#1f642c";
        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
          offsetsX[i] = 0;
        }
        drops[i]++;
      }
    };

    const intervalId = setInterval(drawMatrix, 65);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener("resize", resizeMatrix);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="matrix-rain-canvas"
      style={{ opacity: enabled ? 1 : 0 }}
    />
  );
}
