import { Compass, MapPin, Phone, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, RESORT_INFO } from "@/data/resort";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-[#F5F2EB]/10 bg-[#050907] pt-14 pb-24 sm:py-14 text-[#B7C2BA]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B26]/40 bg-[#10281E]">
                <Compass className="h-5 w-5 text-[#D99B26]" />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[#F5F2EB]">
                  {RESORT_INFO.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D99B26]">
                  Dandeli • Karnataka
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs sm:text-sm leading-relaxed">
              {RESORT_INFO.tagline} Your premier jungle resort for Kali River
              white-water rafting, luxury cottages, and authentic Malnad
              hospitality.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Accommodations", href: "#stays" },
                { label: "Water & Jungle Adventures", href: "#adventures" },
                { label: "Resort Amenities", href: "#amenities" },
                { label: "Moments Gallery", href: "#gallery" },
                { label: "Travel FAQs", href: "#faq" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F5F2EB]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
              Reservations &amp; Location
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B26]" />
                <span>{RESORT_INFO.location}</span>
              </li>
              <li>
                <a
                  href={RESORT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F5F2EB]"
                >
                  <Phone className="h-4 w-4 text-[#D99B26]" />
                  <span>{RESORT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Dandeli Kalivana Resort! I would like to inquire about booking."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F5F2EB]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D99B26]" />
                  <span>WhatsApp Concierge</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F5F2EB]/10 pt-6 text-xs text-[#B7C2BA]/75">
          <p>
            &copy; {year} {RESORT_INFO.name}. All rights reserved.
          </p>
          <p>Crafted for the Wild Kali River • Dandeli, Karnataka</p>
        </div>
      </div>
    </footer>
  );
}
