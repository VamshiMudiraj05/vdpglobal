import type { Metadata } from "next";
import { CORE_SERVICES, SHIPMENT_CATEGORIES, SITE_CONFIG } from "@/data/site-content";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { LineMask } from "@/components/LineMask";

export const metadata: Metadata = {
  title: "Services",
  description:
    "International, domestic and doorstep courier from Hyderabad. Handling criteria for documents, electronics, medicines, clothes, and pickles.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black text-white pt-32 pb-20 sm:pt-40 sm:pb-28 border-b border-white/15">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="mono-kicker text-white/55 mb-5">Courier services</p>
          <LineMask immediate delay={0.1}>
            <h1 className="display-hero max-w-4xl text-balance">
              International, domestic and doorstep courier from Hyderabad
            </h1>
          </LineMask>
          <p className="lead-copy text-white/75 max-w-2xl mt-7">
            VDP Global Logistics focuses on international courier services, with
            domestic courier and doorstep pickup also available. Shipment options
            depend on applicable regulations.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <PillButton href="/contact" variant="light">
              Submit Item Details
            </PillButton>
            <PillButton
              href={SITE_CONFIG.contact.phoneHref}
              variant="outline-light"
              external
            >
              Call {SITE_CONFIG.contact.phoneShort}
            </PillButton>
          </div>
        </div>
      </section>

      {/* Three ways we move your shipments */}
      <section className="bg-white text-black py-20 sm:py-28 border-b border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <div className="pb-12 border-b border-hairline">
              <p className="mono-kicker text-muted mb-3">Our services</p>
              <h2 className="display-section">
                Three ways we move your shipments
              </h2>
              <p className="text-base text-black/70 mt-3">
                Each service follows its own route, documentation and handover
                steps.
              </p>
            </div>
          </Reveal>

          <div className="divide-y divide-hairline border-b border-hairline">
            {CORE_SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <div
                  id={service.id}
                  className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-24"
                >
                  <div className="lg:col-span-4">
                    <span className="mono-kicker text-muted block mb-2">
                      {service.code}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-tight">
                      {service.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <p className="text-base sm:text-lg text-black/85 leading-relaxed">
                      {service.detail}
                    </p>
                    <p className="text-sm text-black/60 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Accepted commodities & handling criteria */}
      <section className="bg-stone text-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <div className="pb-12 border-b border-black/15">
              <p className="mono-kicker text-black/60 mb-3">
                Accepted commodities
              </p>
              <h2 className="display-section">Handling criteria by category</h2>
              <p className="text-base text-black/75 mt-3 max-w-2xl">
                Packaging, documentation, and permissibility depend on the item
                type and destination country rules.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/15 border border-black/15 mt-10">
            {SHIPMENT_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.05}>
                <div className="bg-white p-8 sm:p-10 h-full flex flex-col justify-between">
                  <div>
                    <span className="mono-kicker text-muted block mb-3">
                      {cat.code}
                    </span>
                    <h3 className="text-2xl font-medium tracking-tight mb-3">
                      {cat.title}
                    </h3>
                    <p className="text-sm sm:text-base text-black/80 leading-relaxed mb-4">
                      {cat.summary}
                    </p>
                  </div>
                  <p className="text-xs text-black/60 pt-4 border-t border-hairline leading-relaxed">
                    {cat.regulationNote}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-8">
            <p className="text-base text-black/80">
              Unsure if your item is permitted for your destination?
            </p>
            <PillButton href="/contact" variant="dark">
              Confirm Before Dispatch
            </PillButton>
          </div>
        </div>
      </section>
    </>
  );
}
