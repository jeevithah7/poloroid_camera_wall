"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";

const statuses = [
  "Initializing memory bank...",
  "Loading cameras...",
  "Mounting wall...",
  "Indexing polaroids...",
  "Ready!",
];

type BootScreenProps = {
  onDone: () => void;
};

export function BootScreen({ onDone }: BootScreenProps) {
  const [progress, setProgress] = useState(0);

  const status = useMemo(() => {
    const idx = Math.min(statuses.length - 1, Math.floor((progress / 100) * statuses.length));
    return statuses[idx];
  }, [progress]);

  useEffect(() => {
    const startDelay = window.setTimeout(() => {
      const startedAt = performance.now();
      const durationMs = 2500;
      const id = window.setInterval(() => {
        const t = (performance.now() - startedAt) / durationMs;
        const next = Math.min(100, Math.round(t * 100));
        setProgress(next);
        if (next >= 100) {
          window.clearInterval(id);
          window.setTimeout(onDone, 350);
        }
      }, 50);
    }, 250);

    return () => window.clearTimeout(startDelay);
  }, [onDone]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center desktop-wallpaper p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 14 }}
          className="w-full max-w-xl"
        >
          <Y2KWindow title="Loading screen" className="w-full">
            <div className="space-y-4">
              <div className="text-center">
                <p className="pixel-text text-4xl">POLAROID.WALL OS v0.2</p>
              </div>

              <div className="y2k-border bg-white p-3">
                <p className="pixel-text text-2xl">Loading... {progress}%</p>
                <div className="mt-2 h-6 w-full border-2 border-[var(--y2k-border)] bg-[#e4e4ff] p-0.5">
                  <div
                    className="h-full bg-[var(--y2k-pink)] transition-[width]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-center">
                <p className="y2k-border bg-white px-5 py-2 text-sm">{status}</p>
              </div>
            </div>
          </Y2KWindow>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

