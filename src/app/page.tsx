import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import {
  SITE_CONFIG,
  PROCESS_STEPS,
} from "@/data/site-content";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { LineMask } from "@/components/LineMask";
import { HeroSection } from "@/components/HeroSection";
import { CorridorTicker } from "@/components/CorridorTicker";
import { ParallaxImage } from "@/components/ParallaxImage";
import { InternationalNetworkViz } from "@/components/InternationalNetworkViz";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { CategoriesShowcase } from "@/components/CategoriesShowcase";
import { EnquiryForm } from "@/components/EnquiryForm";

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

          <ServicesShowcase />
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

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <CategoriesShowcase />
              </Reveal>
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
