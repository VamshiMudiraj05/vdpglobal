import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-content";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-black text-white border-t border-white/15">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-16 pb-20 sm:pb-8">
        {/* Top Columns */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 border-b border-white/15">
          {/* Menu */}
          <div className="md:col-span-2">
            <h3 className="mono-kicker text-white/50 mb-5">Menu</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/85 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4">
            <h3 className="mono-kicker text-white/50 mb-5">Contacts</h3>
            <div className="space-y-3 text-sm">
              <p>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="text-white/90 hover:text-white underline decoration-white/30 underline-offset-4 transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="text-white/90 hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p className="text-white/60 leading-relaxed max-w-xs pt-1">
                {SITE_CONFIG.contact.address}
              </p>
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-2">
            <h3 className="mono-kicker text-white/50 mb-5">Socials</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h3 className="mono-kicker text-white/50 mb-4">
              Subscribe to our newsletter
            </h3>
            <p className="text-sm text-white/65 mb-4">
              Receive service updates and international dispatch guidance from our Hyderabad desk.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Monumental Typographic Brand Lockup (UI Reference signature) */}
        <div className="py-10 sm:py-14 border-b border-white/15 overflow-hidden">
          <p
            className="font-medium tracking-[-0.03em] leading-[0.88] text-white select-none text-[clamp(2rem,10.5vw,8.5rem)] whitespace-nowrap"
            aria-hidden="true"
          >
            VDP GLOBAL
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.08em] text-[11px]">
            Hyderabad · International &amp; Domestic Dispatch
          </p>
        </div>
      </div>
    </footer>
  );
}
