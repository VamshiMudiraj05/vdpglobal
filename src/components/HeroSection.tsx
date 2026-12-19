"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site-content";
import { PillButton } from "@/components/PillButton";
import { LineMask } from "@/components/LineMask";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92svh] flex flex-col justify-between bg-black text-white pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden"
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-air-freight.jpg"
          alt="International air cargo freighter on tarmac at twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/75"
        aria-hidden="true"
      />

      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 flex-1 flex flex-col justify-between gap-14 will-change-transform"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
          <p className="mono-kicker text-white/80 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            Hyderabad international courier
          </p>
          <p className="mono-kicker text-white/55">
            Sanath Nagar · Erragadda · 500070
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <LineMask immediate delay={0.1}>
              <h1 className="display-hero text-white text-balance">
                International courier service from Hyderabad
              </h1>
            </LineMask>
          </div>

          <div className="lg:col-span-4 space-y-7">
            <LineMask immediate delay={0.22}>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                Send documents and parcels worldwide, with domestic courier and
                doorstep pickup also available. Shipment options depend on the
                item and destination rules.
              </p>
            </LineMask>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <PillButton href="/contact" variant="light" className="w-full sm:w-auto">
                Contact us
              </PillButton>
              <PillButton
                href={SITE_CONFIG.contact.phoneHref}
                variant="outline-light"
                external
                className="w-full sm:w-auto"
              >
                Call {SITE_CONFIG.contact.phoneShort}
              </PillButton>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
