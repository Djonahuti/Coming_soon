import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Orb {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  hue: number;
}

export function LiquidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let orbs: Orb[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initOrbs = () => {
      const count = window.innerWidth < 768 ? 4 : 6;
      orbs = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: 120 + Math.random() * 180,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        hue: i % 2 === 0 ? 350 : 0,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const gradient = ctx.createRadialGradient(
        window.innerWidth * 0.5,
        window.innerHeight * 0.3,
        0,
        window.innerWidth * 0.5,
        window.innerHeight * 0.5,
        window.innerWidth * 0.8,
      );
      gradient.addColorStop(0, "#121212");
      gradient.addColorStop(0.5, "#0a0a0a");
      gradient.addColorStop(1, "#050505");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;

        if (orb.x < -orb.radius) orb.x = window.innerWidth + orb.radius;
        if (orb.x > window.innerWidth + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = window.innerHeight + orb.radius;
        if (orb.y > window.innerHeight + orb.radius) orb.y = -orb.radius;

        const g = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius,
        );
        g.addColorStop(0, `hsla(${orb.hue}, 75%, 42%, 0.35)`);
        g.addColorStop(0.4, `hsla(${orb.hue}, 70%, 35%, 0.12)`);
        g.addColorStop(1, "transparent");

        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      animationId = requestAnimationFrame(draw);
    };

    resize();
    initOrbs();
    draw();

    const handleResize = () => {
      resize();
      initOrbs();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-20"
        aria-hidden="true"
      />
      <div className="noise-overlay fixed inset-0 -z-10 opacity-[0.035]" aria-hidden="true" />
      <motion.div
        className="fixed inset-0 -z-10 bg-gradient-to-b from-transparent via-black/20 to-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        aria-hidden="true"
      />
    </>
  );
}
