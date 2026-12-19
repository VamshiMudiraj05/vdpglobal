import type { Metadata } from "next";
import { PROCESS_STEPS, SITE_CONFIG } from "@/data/site-content";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";
import { LineMask } from "@/components/LineMask";

export const metadata: Metadata = {
  title: "Why Us",
  description:
    "Clear communication, regulatory diligence, careful handling. Four steps from booking to handoff with VDP Global Logistics in Hyderabad.",
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black text-white pt-32 pb-20 sm:pt-40 sm:pb-28 border-b border-white/15">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="mono-kicker text-white/55 mb-5">Why VDP Global</p>
          <LineMask immediate delay={0.1}>
            <h1 className="display-hero max-w-4xl text-balance">
              Clear communication, regulatory diligence, careful handling
            </h1>
          </LineMask>
          <p className="lead-copy text-white/75 max-w-2xl mt-7">
            Hyderabad-based and focused on international courier service, we
            explain each shipment&apos;s requirements before it leaves the city,
            so you know what applies to your parcel.
          </p>
        </div>
      </section>

      {/* Four steps from booking to handoff */}
      <section className="bg-white text-black py-20 sm:py-28 border-b border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <Reveal>
            <div className="pb-12 border-b border-hairline">
              <p className="mono-kicker text-muted mb-3">How we work</p>
              <h2 className="display-section">
                Four steps from booking to handoff
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-hairline border-b border-hairline">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="p-7 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    <span className="mono-kicker text-muted block mb-8">
                      {item.step}
                    </span>
                    <h3 className="text-xl font-medium tracking-tight mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-black/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our commitment */}
      <section className="bg-stone text-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="mono-kicker text-black/60 mb-3">Our commitment</p>
                <h2 className="display-section">Facts, not promises</h2>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <Reveal delay={0.08}>
                <p className="text-base sm:text-lg text-black/85 leading-relaxed">
                  Transit timelines depend on the carrier, route and customs
                  review, so we share realistic estimates rather than guaranteed
                  dates. We state clearly what we can and cannot handle for each
                  item category.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="text-base sm:text-lg text-black/85 leading-relaxed">
                  Medicines, clothes, pickles, electronics and documents each
                  carry their own rules. Before dispatch we run factual
                  compliance checks against applicable regulations, and we tell
                  you plainly if a shipment cannot travel as requested.
                </p>
              </Reveal>
              <div className="pt-4 flex flex-wrap gap-3">
                <PillButton href="/contact" variant="dark">
                  Send Shipment Enquiry
                </PillButton>
                <PillButton
                  href={SITE_CONFIG.contact.phoneHref}
                  variant="outline-dark"
                  external
                >
                  Call {SITE_CONFIG.contact.phoneShort}
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
