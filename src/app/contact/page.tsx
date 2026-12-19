import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-content";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { LineMask } from "@/components/LineMask";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send your shipment enquiry to VDP Global Logistics in Sanath Nagar, Erragadda, Hyderabad. Call (+91) 7995707796 or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black text-white pt-32 pb-20 sm:pt-40 sm:pb-24 border-b border-white/15">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="mono-kicker text-white/55 mb-5">Contact VDP Global</p>
          <LineMask immediate delay={0.1}>
            <h1 className="display-hero max-w-4xl text-balance">
              Send your shipment enquiry
            </h1>
          </LineMask>
          <p className="lead-copy text-white/75 max-w-2xl mt-6">
            Tell us what you need to send and where it is going. Share the
            destination, parcel weight, and commodity type, and we will confirm
            what can be shipped under applicable regulations.
          </p>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="bg-white text-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <p className="mono-kicker text-muted mb-2">Direct Channels</p>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                  Hyderabad Dispatch Desk
                </h2>
              </Reveal>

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
                  <MessageCircle className="h-4 w-4 mt-1 text-signal shrink-0" aria-hidden="true" />
                  <div>
                    <p className="mono-kicker text-muted mb-1">WhatsApp</p>
                    <a
                      href={SITE_CONFIG.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium hover:underline underline-offset-4"
                    >
                      Chat on WhatsApp ({SITE_CONFIG.contact.phoneShort})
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
            </div>

            <div className="lg:col-span-7">
              <div className="border border-hairline bg-stone/30 p-6 sm:p-10">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
