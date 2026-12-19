"use client";

import { motion, useReducedMotion } from "framer-motion";

const ITEMS = [
  "HYD → JFK · USA & CANADA",
  "HYD → LHR · UNITED KINGDOM",
  "HYD → DXB · UAE & GCC",
  "HYD → FRA · EUROPE",
  "HYD → SIN · SINGAPORE",
  "HYD → SYD · AUSTRALIA",
  "DOORSTEP PICKUP · HYDERABAD",
];

export function CorridorTicker() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden border-y border-white/15 bg-black text-white py-3.5 select-none">
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={
          shouldReduceMotion
            ? undefined
            : {
                repeat: Infinity,
                ease: "linear",
                duration: 28,
              }
        }
      >
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-8">
            <span className="mono-kicker text-white/75">{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
