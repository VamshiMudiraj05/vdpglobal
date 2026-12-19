"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FileText, Pill, Utensils, Shirt, Cpu, ShieldAlert } from "lucide-react";
import { SHIPMENT_CATEGORIES, SITE_CONFIG } from "@/data/site-content";
import { PillButton } from "@/components/PillButton";

const categoryIcons = {
  documents: FileText,
  medicines: Pill,
  "food-pickles": Utensils,
  clothes: Shirt,
  electronics: Cpu,
} as const;

export function CategoriesShowcase() {
  const [selectedId, setSelectedId] = useState<string>(SHIPMENT_CATEGORIES[0].id);
  const shouldReduceMotion = useReducedMotion();
  const active =
    SHIPMENT_CATEGORIES.find((c) => c.id === selectedId) ?? SHIPMENT_CATEGORIES[0];
  const ActiveIcon = categoryIcons[active.id];

  return (
    <div className="space-y-6">
      {/* Category Selector Tabs */}
      <div
        role="tablist"
        aria-label="Shipment categories"
        className="flex flex-wrap gap-2"
      >
        {SHIPMENT_CATEGORIES.map((cat) => {
          const isSelected = cat.id === selectedId;
          const Icon = categoryIcons[cat.id];
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(cat.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] border transition-all cursor-pointer ${
                isSelected
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-black/15 hover:border-black"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Category Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="border border-black/15 bg-white p-6 sm:p-10 space-y-6"
        >
          <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
            <div>
              <span className="mono-kicker text-muted block mb-1.5">
                {active.code} · ACCEPTED COMMODITY
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight">
                {active.title}
              </h3>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-black/15 bg-stone/50">
              <ActiveIcon className="h-5 w-5 text-black" aria-hidden="true" />
            </div>
          </div>

          <p className="text-base sm:text-lg text-black/80 leading-relaxed">
            {active.summary}
          </p>

          <div className="flex items-start gap-3 bg-stone/60 border border-black/10 p-4">
            <ShieldAlert className="h-4 w-4 text-black mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="mono-kicker text-black/60 mb-1">
                Compliance &amp; Packaging Note
              </p>
              <p className="text-xs sm:text-sm text-black/80 leading-relaxed">
                {active.regulationNote}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <PillButton href="/#enquiry" variant="dark">
              Enquire about {active.title}
            </PillButton>
            <PillButton
              href={SITE_CONFIG.contact.whatsappHref}
              variant="outline-dark"
              external
            >
              Confirm on WhatsApp
            </PillButton>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
