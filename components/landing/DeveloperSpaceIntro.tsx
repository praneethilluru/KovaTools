"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoMark } from "@/components/landing/LogoMark";

// Set to true only after the intro completes so React Strict Mode's
// double-mount in development never skips the initial splash.
let hasPlayedIntroThisLoad = false;

export function DeveloperSpaceIntro() {
  const [visible, setVisible] = useState(() => !hasPlayedIntroThisLoad);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (hasPlayedIntroThisLoad) {
      setVisible(false);
      return;
    }

    const durationMs = 2100;
    const holdAfterFullMs = 350;
    const start = performance.now();
    let rafId = 0;
    let closeTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = setTimeout(() => {
          hasPlayedIntroThisLoad = true;
          setVisible(false);
        }, holdAfterFullMs);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kova-dev-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F7F5] px-6"
          aria-live="polite"
        >
          {/* Subtle atmospheric backdrop */}
          <div
            aria-hidden="true"
            className="bg-editorial-dots pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#E2F2F9]/75 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <LogoMark size={48} className="shadow-sm" />

            <p className="mt-5 font-mono text-[14px] font-medium tracking-[-0.01em] text-[#141413] sm:text-[15px]">
              Entering into Developer Space
            </p>
            <p className="mt-1.5 text-xs text-[#666662]">
              KovaTools · 86 local client-side utilities
            </p>

            {/* Sleek rAF-driven loading line */}
            <div className="mt-6 h-[3px] w-64 overflow-hidden rounded-full bg-[#E5E5E0]">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#262522] via-[#2F95C6] to-[#262522]"
              />
            </div>

            <span className="mt-2.5 font-mono text-[11px] tabular-nums text-[#666662]">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
