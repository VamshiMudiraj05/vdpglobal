"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plane, PackageCheck, ShieldCheck } from "lucide-react";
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

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.88], [1, 0.15]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[96svh] flex flex-col justify-between bg-black text-white pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden"
    >
      {/* Background Air Freight Photography with Scroll Parallax */}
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
          className="object-cover opacity-50"
        />
      </motion.div>

      {/* Architectural Grid & Scrim */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/75"
        aria-hidden="true"
      />

      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 flex-1 flex flex-col justify-between gap-12 will-change-transform"
      >
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
          <p className="mono-kicker text-white/85 flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            Hyderabad international courier
          </p>
          <p className="mono-kicker text-white/55">
            Sanath Nagar · Erragadda · Telangana 500070
          </p>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Monumental Display Headline + CTAs */}
          <div className="lg:col-span-8 space-y-8">
            <LineMask immediate delay={0.08}>
              <h1 className="display-hero text-white text-balance">
                International courier service from Hyderabad
              </h1>
            </LineMask>

            <LineMask immediate delay={0.18}>
              <p className="text-base sm:text-xl text-white/80 leading-relaxed max-w-2xl">
                Send documents and parcels worldwide, with domestic courier and
                doorstep pickup also available. Shipment options depend on the
                item and destination rules.
              </p>
            </LineMask>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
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
              <PillButton
                href={SITE_CONFIG.contact.whatsappHref}
                variant="outline-light"
                external
                className="w-full sm:w-auto"
              >
                WhatsApp Dispatch
              </PillButton>
            </motion.div>
          </div>

          {/* Right: Interactive Hyderabad Dispatch Desk Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="border border-white/20 bg-black/75 backdrop-blur-md p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <span className="mono-kicker text-white/60">DISPATCH DESK</span>
                <span className="mono-kicker text-signal">HYD · ACTIVE</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Plane className="h-4 w-4 text-white/70 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-white">Worldwide Air Forwarding</p>
                    <p className="text-xs text-white/60 mt-0.5">
                      Documents, medicines, pickles, clothes &amp; electronics
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PackageCheck className="h-4 w-4 text-white/70 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-white">Doorstep Pickup in Hyderabad</p>
                    <p className="text-xs text-white/60 mt-0.5">
                      Collection &amp; packing check from your home or office
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-white/70 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-white">Regulatory Pre-Check</p>
                    <p className="text-xs text-white/60 mt-0.5">
                      Customs paperwork &amp; destination rules verified upfront
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/#enquiry"
                className="group flex items-center justify-between border-t border-white/15 pt-4 text-xs font-bold uppercase tracking-[0.08em] text-white/90 hover:text-white"
              >
                <span>Start Shipment Enquiry</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
