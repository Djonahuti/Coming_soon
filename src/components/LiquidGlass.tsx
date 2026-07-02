import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface LiquidGlassProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  enableTilt?: boolean;
}

export function LiquidGlass({
  children,
  className,
  intensity = 12,
  enableTilt = true,
}: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const glareX = useTransform(springRotateY, [-intensity, intensity], [0, 100]);
  const glareY = useTransform(springRotateX, [intensity, -intensity], [0, 100]);
  const refractionBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `conic-gradient(from 180deg at ${x}% ${y}%, rgba(196,30,58,0.08), rgba(255,255,255,0.06), rgba(196,30,58,0.04), transparent)`,
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !enableTilt) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setMousePos({ x: x * 100, y: y * 100 });
    rotateY.set((x - 0.5) * intensity);
    rotateX.set((0.5 - y) * intensity);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setMousePos({ x: 50, y: 50 });
  };

  return (
    <motion.div
      ref={ref}
      className={cn("liquid-glass-3d group relative", className)}
      style={
        enableTilt
          ? {
              rotateX: springRotateX,
              rotateY: springRotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="liquid-glass-shine pointer-events-none absolute inset-0 rounded-[inherit] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 35%, transparent 65%)`,
        }}
        aria-hidden="true"
      />
      {enableTilt && (
        <motion.div
          className="liquid-glass-refraction pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: refractionBackground }}
          aria-hidden="true"
        />
      )}
      <div className="liquid-glass-edge pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
