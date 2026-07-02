import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IconLoader2 } from "@tabler/icons-react";

const phases = [
  { label: "Architecture", progress: 100 },
  { label: "Core Systems", progress: 72 },
  { label: "Staff Portal", progress: 45 },
  { label: "Final QA", progress: 12 },
];

export function ProgressSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const overallProgress = Math.round(
    phases.reduce((sum, phase) => sum + phase.progress, 0) / phases.length,
  );

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-white/50">Upgrade progress</p>
          <p className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
            {mounted ? `${overallProgress}%` : "—"}
            <span className="ml-2 text-sm font-normal text-white/40">complete</span>
          </p>
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="text-ats-red-light/70"
        >
          <IconLoader2 className="h-5 w-5" stroke={1.5} />
        </motion.div>
      </div>

      <div className="space-y-4">
        {phases.map((phase, index) => (
          <div key={phase.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/70">{phase.label}</span>
              <span className="tabular-nums text-white/45">
                {mounted ? `${phase.progress}%` : "—"}
              </span>
            </div>
            <div className="progress-track h-1.5 overflow-hidden rounded-full">
              <motion.div
                className="progress-fill h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: mounted ? `${phase.progress}%` : 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.2 + index * 0.15,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
