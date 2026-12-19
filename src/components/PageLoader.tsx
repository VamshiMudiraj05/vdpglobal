"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (sessionStorage.getItem("vdp_loader_seen")) return;

    let intervalId: number | undefined;
    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
      let current = 0;
      intervalId = window.setInterval(() => {
        current += Math.floor(Math.random() * 14) + 12;
        if (current >= 100) {
          current = 100;
          setProgress(100);
          if (intervalId) window.clearInterval(intervalId);
          window.setTimeout(() => {
            sessionStorage.setItem("vdp_loader_seen", "1");
            setVisible(false);
          }, 220);
        } else {
          setProgress(current);
        }
      }, 50);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-black text-white p-6 sm:p-10 pointer-events-auto"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <span className="mono-kicker text-white/70">VDP Global Logistics</span>
            <span className="mono-kicker text-white/50">Hyderabad · HYD</span>
          </div>

          <div className="flex items-end justify-between">
            <p className="text-sm sm:text-base text-white/60 max-w-xs">
              International courier &amp; domestic dispatch
            </p>
            <span className="font-mono text-5xl sm:text-7xl font-normal tracking-tight tabular-nums">
              {String(progress).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
