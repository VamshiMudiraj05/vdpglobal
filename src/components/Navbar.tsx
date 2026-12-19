"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site-content";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/92 backdrop-blur-md border-b border-white/12 text-white"
            : "bg-black/75 backdrop-blur-sm border-b border-white/10 text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8">
          {/* Brand Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-white rounded-sm"
          >
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/25 bg-white">
              <Image
                src={SITE_CONFIG.logo}
                alt={SITE_CONFIG.name}
                fill
                sizes="32px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-[0.06em] text-white leading-none">
                VDP Global
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 leading-tight mt-0.5">
                Logistics · HYD
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                    isActive ? "text-white" : "text-white/65 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Quick Call CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/30 bg-white text-black px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-all hover:bg-stone hover:border-white"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneShort}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex md:hidden items-center gap-2 rounded-full border border-white/30 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-white hover:border-white"
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-black text-white pt-24 pb-8 px-6 md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/15 border-t border-b border-white/15">
              {SITE_CONFIG.navLinks.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-5 text-2xl font-medium tracking-tight"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-white/45">
                        0{idx + 1}
                      </span>
                      <span className={isActive ? "text-white" : "text-white/80"}>
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-white/50" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 space-y-4">
              <p className="mono-kicker text-white/50">Hyderabad Dispatch Desk</p>
              <div className="flex flex-col gap-3">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-black px-5 py-3.5 text-xs font-bold uppercase tracking-[0.08em]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 text-white px-5 py-3.5 text-xs font-bold uppercase tracking-[0.08em]"
                >
                  <span>WhatsApp {SITE_CONFIG.contact.phoneShort}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="text-xs text-white/55 pt-2">
                {SITE_CONFIG.contact.address}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
