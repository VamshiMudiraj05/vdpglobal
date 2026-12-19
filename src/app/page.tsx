import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Plane,
  Truck,
  PackageCheck,
  FileText,
  Pill,
  Utensils,
  Shirt,
  Cpu,
} from "lucide-react";
import {
  SITE_CONFIG,
  CORE_SERVICES,
  SHIPMENT_CATEGORIES,
  PROCESS_STEPS,
} from "@/data/site-content";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { LineMask } from "@/components/LineMask";
import { HeroSection } from "@/components/HeroSection";
import { CorridorTicker } from "@/components/CorridorTicker";
import { ParallaxImage } from "@/components/ParallaxImage";
import { InternationalNetworkViz } from "@/components/InternationalNetworkViz";
import { EnquiryForm } from "@/components/EnquiryForm";

const serviceIcons = {
  international: Plane,
  domestic: Truck,
  doorstep: PackageCheck,
} as const;

const categoryIcons = {
  documents: FileText,
  medicines: Pill,
  "food-pickles": Utensils,
  clothes: Shirt,
  electronics: Cpu,
} as const;

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION (Scroll-linked parallax + LineMask typography) */}
      <HeroSection />

      {/* 1B. CONTINUOUS CORRIDOR TICKER */}
      <CorridorTicker />

      {/* 2. CORE SERVICES (White editorial hairline grid) */}
      <section className="bg-white text-black py-20 sm:py-28 border-b border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-hairline">
            <div className="lg:col-span-5">
              <p className="mono-kicker text-muted mb-3">Core services</p>
              <LineMask>
                <h2 className="display-section">
                  Three ways we move your shipments
                </h2>
              </LineMask>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-end">
              <Reveal delay={0.1}>
                <p className="lead-copy text-black/75 max-w-2xl">
                  International courier forwarding is our main focus, supported
                  by domestic courier routes and doorstep pickup across
                  Hyderabad.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline border-b border-hairline">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = serviceIcons[service.id];
              return (
                <Reveal key={service.id} delay={idx * 0.1}>
                  <Link
                    href={service.href}
                    className="group flex flex-col justify-between h-full p-6 sm:p-9 transition-colors duration-300 hover:bg-stone/50"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-10">
                        <span className="mono-kicker text-muted">
                          {service.code}
                        </span>
                        <Icon
                          className="h-5 w-5 text-black/70 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-medium tracking-tight mb-4 transition-transform duration-300 group-hover:translate-x-1">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-10 pt-5 border-t border-hairline flex items-center justify-between text-xs font-bold uppercase tracking-[0.08em]">
                      <span>Explore service</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERNATIONAL SHIPPING VISUALIZATION (Dark band) */}
      <section className="bg-black text-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <p className="mono-kicker text-white/50 mb-3">
                Global dispatch corridors
              </p>
              <LineMask>
                <h2 className="display-section text-white">
                  Air forwarding from Hyderabad to global destinations
                </h2>
              </LineMask>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <Reveal delay={0.1}>
                <p className="text-base text-white/70 leading-relaxed max-w-xl">
                  Every international consignment is routed with carrier schedules
                  and checked against destination import rules before leaving our
                  Hyderabad hub.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.12}>
            <InternationalNetworkViz />
          </Reveal>
        </div>
      </section>

      {/* 4. SHIPMENT CATEGORIES (Warm Stone #e3e1de band with ParallaxImage) */}
      <section className="bg-stone text-black py-20 sm:py-28 border-b border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <p className="mono-kicker text-black/60 mb-3">
                Shipment categories
              </p>
              <LineMask>
                <h2 className="display-section">
                  Medicines, food, apparel, electronics and documents
                </h2>
              </LineMask>
              <Reveal delay={0.1}>
                <p className="text-base text-black/75 leading-relaxed mt-5">
                  We handle shipments of medicines, pickles, clothes,
                  electronics and documents. Each category is subject to
                  applicable regulations, and packaging and paperwork depend on
                  the item and destination.
                </p>
                <p className="text-sm text-black/65 leading-relaxed mt-3">
                  Share your item details before dispatch so we can confirm what
                  is permitted for your route.
                </p>

                <ParallaxImage
                  src="/images/hub-operations.jpg"
                  alt="International courier parcels and document pouches staged for inspection"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="mt-8 aspect-[4/3] border border-black/15"
                />
              </Reveal>
            </div>

            <div className="lg:col-span-7 divide-y divide-black/15 border-t border-b border-black/15">
              {SHIPMENT_CATEGORIES.map((cat, idx) => {
                const Icon = categoryIcons[cat.id];
                return (
                  <Reveal key={cat.id} delay={idx * 0.06}>
                    <div className="group py-7 sm:py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-5 transition-colors hover:bg-white/40 px-2 -mx-2">
                      <div className="flex items-start gap-4">
                        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-black/20 bg-white transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-4 w-4 text-black" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="mono-kicker text-black/55 block mb-1">
                            {cat.code}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-medium tracking-tight mb-2">
                            {cat.title}
                          </h3>
                          <p className="text-sm sm:text-base text-black/75 leading-relaxed max-w-xl">
                            {cat.summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              <div className="py-7 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-medium text-black/80">
                  Review full handling &amp; documentation criteria
                </span>
                <PillButton href="/services" variant="dark">
                  View all handling rules
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE VDP & DOORSTEP PICKUP PROCESS (White band with ParallaxImage) */}
      <section className="bg-white text-black py-20 sm:py-28 border-b border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-hairline">
            <div className="lg:col-span-6">
              <p className="mono-kicker text-muted mb-3">
                Doorstep pickup &amp; dispatch process
              </p>
              <LineMask>
                <h2 className="display-section">
                  Four steps from booking to handoff
                </h2>
              </LineMask>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-end gap-4">
              <Reveal delay={0.1}>
                <p className="text-base text-black/75 leading-relaxed">
                  Hyderabad-based and focused on international courier service,
                  we explain each shipment&apos;s requirements before it leaves the
                  city, so you know what applies to your parcel.
                </p>
                <div className="mt-4">
                  <PillButton href="/why-us" variant="outline-dark">
                    Why VDP Global Logistics
                  </PillButton>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-hairline border border-hairline">
              {PROCESS_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.08}>
                  <div className="bg-white p-7 sm:p-8 h-full flex flex-col justify-between transition-colors duration-300 hover:bg-stone/35">
                    <div>
                      <span className="mono-kicker text-muted block mb-6">
                        STEP {item.step}
                      </span>
                      <h3 className="text-xl font-medium tracking-tight mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-black/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <ParallaxImage
                  src="/images/doorstep-dispatch.jpg"
                  alt="Doorstep courier pickup and parcel handover in Hyderabad"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="aspect-[4/3] border border-hairline"
                />
                <div className="mt-5 border-t border-hairline pt-4 flex items-center justify-between text-xs text-black/70">
                  <span className="mono-kicker">Facts, not promises</span>
                  <span>Realistic estimates &amp; clear compliance</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DISPATCH ENQUIRY & CONTACT INFORMATION */}
      <section id="enquiry" className="bg-white text-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="mono-kicker text-muted mb-3">Dispatch enquiry</p>
                <LineMask>
                  <h2 className="display-section">
                    Tell us what you need to send
                  </h2>
                </LineMask>
                <Reveal delay={0.1}>
                  <p className="text-base text-black/75 leading-relaxed mt-4">
                    Share your destination and item type, and our team will guide
                    you on the shipment options available.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.15}>
                <div className="divide-y divide-hairline border-t border-b border-hairline">
                  <div className="py-5 flex items-start gap-4">
                    <Phone className="h-4 w-4 mt-1 text-black/60 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="mono-kicker text-muted mb-1">Phone</p>
                      <a
                        href={SITE_CONFIG.contact.phoneHref}
                        className="text-base font-medium hover:underline underline-offset-4"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Mail className="h-4 w-4 mt-1 text-black/60 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="mono-kicker text-muted mb-1">Email</p>
                      <a
                        href={SITE_CONFIG.contact.emailHref}
                        className="text-base font-medium hover:underline underline-offset-4 break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <MapPin className="h-4 w-4 mt-1 text-black/60 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="mono-kicker text-muted mb-1">Address</p>
                      <p className="text-base text-black/85">
                        {SITE_CONFIG.contact.address}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.12}>
                <div className="border border-hairline bg-stone/30 p-6 sm:p-10">
                  <EnquiryForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. READY TO SEND CTA BAND */}
      <section className="bg-stone text-black py-16 sm:py-24 border-t border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="mono-kicker text-black/60 mb-3">Hyderabad Hub</p>
            <LineMask>
              <h2 className="display-section">Ready to send internationally?</h2>
            </LineMask>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-black/75 mt-4 leading-relaxed">
                Schedule doorstep pickup in Hyderabad or call us to discuss your
                international, domestic, or document shipment.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="flex flex-wrap items-center gap-3">
            <PillButton href="/contact" variant="dark">
              Request Dispatch
            </PillButton>
            <PillButton
              href={SITE_CONFIG.contact.whatsappHref}
              variant="outline-dark"
              external
            >
              WhatsApp {SITE_CONFIG.contact.phoneShort}
            </PillButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
