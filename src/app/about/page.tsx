import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-content";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { LineMask } from "@/components/LineMask";
import { ParallaxImage } from "@/components/ParallaxImage";

export const metadata: Metadata = {
  title: "About",
  description:
    "VDP Global Logistics operates from Hyderabad, coordinating cross-border and domestic cargo movement with international courier services as our main focus.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black text-white pt-32 pb-20 sm:pt-40 sm:pb-28 border-b border-white/15">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="mono-kicker text-white/55 mb-5">
            About VDP Global Logistics
          </p>
          <LineMask immediate delay={0.1}>
            <h1 className="display-hero max-w-4xl text-balance">
              An international courier hub based in Hyderabad
            </h1>
          </LineMask>
          <p className="lead-copy text-white/75 max-w-2xl mt-7">
            VDP Global Logistics operates from Hyderabad, coordinating
            cross-border and domestic cargo movement with international courier
            services as our main focus.
          </p>
        </div>
      </section>

      {/* How we operate */}
      <section className="bg-white text-black py-20 sm:py-28 border-b border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="mono-kicker text-muted mb-3">How we operate</p>
                <h2 className="display-section">
                  Air forwarding, coordinated with domestic transport
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-7 divide-y divide-hairline border-t border-b border-hairline">
              <Reveal delay={0.05}>
                <div className="py-6">
                  <p className="text-base sm:text-lg text-black/85 leading-relaxed">
                    International forwarding runs in coordination with airline
                    networks, handing consignments to carriers on confirmed
                    schedules.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="py-6">
                  <p className="text-base sm:text-lg text-black/85 leading-relaxed">
                    Domestic line-haul transport connects Hyderabad with other
                    Indian cities and feeds outbound cargo to the dispatch
                    point.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="py-6">
                  <p className="text-base sm:text-lg text-black/85 leading-relaxed">
                    Our operations center on compliant packaging, accurate
                    classification, and coordinated air carrier handoffs.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="py-6">
                  <p className="text-base sm:text-lg text-black/85 leading-relaxed">
                    Shipment options for medicines, clothes, pickles,
                    electronics and documents depend on applicable regulations.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Handling standards */}
      <section className="bg-stone text-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <ParallaxImage
                  src="/images/hub-operations.jpg"
                  alt="VDP Global Logistics staging and inspection hub"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/3] border border-black/15"
                />
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Reveal delay={0.1}>
                <p className="mono-kicker text-black/60">Handling standards</p>
                <h2 className="display-section">
                  Staged, inspected, and documented before dispatch
                </h2>
                <p className="text-base text-black/75 leading-relaxed">
                  Every outbound package is staged, checked against its declared
                  contents, and paired with the customs documentation it needs
                  before it leaves our hub.
                </p>
                <p className="text-base text-black/75 leading-relaxed">
                  Shipments are handled in line with applicable carrier and
                  customs regulations, so clients can prepare international
                  parcels with clear guidance.
                </p>
                <div className="pt-4 flex flex-wrap gap-3">
                  <PillButton href="/services" variant="dark">
                    View Services
                  </PillButton>
                  <PillButton
                    href={SITE_CONFIG.contact.whatsappHref}
                    variant="outline-dark"
                    external
                  >
                    WhatsApp {SITE_CONFIG.contact.phoneShort}
                  </PillButton>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
