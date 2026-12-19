import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for VDP Global Logistics dispatch enquiries and communications.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white text-black pt-32 pb-24 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <div className="border-b border-hairline pb-8">
          <p className="mono-kicker text-muted mb-3">Legal</p>
          <h1 className="display-section">Privacy Policy</h1>
        </div>

        <div className="space-y-6 text-base text-black/80 leading-relaxed">
          <p>
            {SITE_CONFIG.name} collects the contact details you submit through our
            dispatch enquiry and newsletter forms solely to respond to your
            shipment requests, provide regulatory guidance, and coordinate
            pickup or courier services.
          </p>
          <p>
            We do not sell or rent your personal information to third parties.
            Shipment details may be shared with partner carriers and customs
            authorities strictly as required to process and clear your
            consignment.
          </p>
          <p>
            You may withdraw your consent or request deletion of your enquiry
            details at any time by contacting us at{" "}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="text-black underline underline-offset-4"
            >
              {SITE_CONFIG.contact.email}
            </a>{" "}
            or calling{" "}
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="text-black underline underline-offset-4"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
