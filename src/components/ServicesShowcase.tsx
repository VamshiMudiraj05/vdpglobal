"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plane, Truck, PackageCheck } from "lucide-react";
import { CORE_SERVICES } from "@/data/site-content";

const serviceIcons = {
  international: Plane,
  domestic: Truck,
  doorstep: PackageCheck,
} as const;

export function ServicesShowcase() {
  const [activeId, setActiveId] = useState<string>(CORE_SERVICES[0].id);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="divide-y divide-hairline border-b border-hairline">
      {CORE_SERVICES.map((service, idx) => {
        const isActive = activeId === service.id;
        const Icon = serviceIcons[service.id];

        return (
          <div
            key={service.id}
            onMouseEnter={() => setActiveId(service.id)}
            className={`transition-colors duration-300 ${
              isActive ? "bg-stone/55" : "bg-white hover:bg-stone/25"
            }`}
          >
            <div className="py-8 sm:py-10 px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Index & Code */}
              <div className="lg:col-span-3 flex items-center justify-between lg:justify-start gap-4">
                <span className="font-mono text-xs text-muted">
                  0{idx + 1}
                </span>
                <span className="mono-kicker text-black/60">{service.code}</span>
                <button
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className="lg:hidden rounded-full border border-black/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                >
                  {isActive ? "Active" : "Details"}
                </button>
              </div>

              {/* Service Title */}
              <div className="lg:col-span-4 flex items-center gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors duration-300 ${
                    isActive
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-hairline"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl sm:text-4xl font-medium tracking-tight">
                  {service.title}
                </h3>
              </div>

              {/* Summary + Expandable Detail */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm sm:text-base text-black/80 leading-relaxed">
                  {service.summary}
                </p>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 border-t border-black/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-xs sm:text-sm text-black/65 leading-relaxed max-w-md">
                          {service.detail}
                        </p>
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-2 rounded-full bg-black text-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] whitespace-nowrap self-start sm:self-center hover:bg-neutral-800 transition-colors"
                        >
                          <span>View Rules</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
