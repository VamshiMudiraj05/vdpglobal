"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-content";

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_CONFIG.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VDP Global Logistics on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-black text-white border border-white/25 pl-3.5 pr-4 py-3 shadow-xl transition-all duration-300 hover:border-white hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signal" />
      </span>
      <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
      <span className="text-[11px] font-bold uppercase tracking-[0.08em]">
        WhatsApp
      </span>
    </a>
  );
}
