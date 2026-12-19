"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface LineMaskProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function LineMask({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: LineMaskProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%", opacity: 0.2 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={immediate ? undefined : { once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
