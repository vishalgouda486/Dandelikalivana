"use client";

import { useState, type FormEvent } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Calendar,
  Users,
  Send,
  ExternalLink,
} from "lucide-react";
import { ACCOMMODATIONS, buildWhatsAppUrl, RESORT_INFO } from "@/data/resort";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [guests, setGuests] = useState("2");
  const [stayPreference, setStayPreference] = useState(
    ACCOMMODATIONS[0].name
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formattedMessage = [
      "Hello Dandeli Kalivana Resort! I would like to inquire about a stay:",
      `• Name: ${name.trim() || "Guest"}`,
      `• Check-in Date: ${checkIn || "Flexible"}`,
      `• Number of Guests: ${guests || "2"}`,
      `• Stay Preference: ${stayPreference}`,
      "Please share availability and package details.",
    ].join("\n");

    const url = buildWhatsAppUrl(formattedMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#070D0A] py-24 sm:py-32 border-t border-[#F5F2EB]/5"
    >
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#10281E]/60 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D99B26]">
            Direct Concierge &amp; Reservations
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#F5F2EB]">
            Begin Your{" "}
            <span className="italic text-[#D99B26]">Dandeli Escape</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B7C2BA]">
            No waiting, no middlemen. Send your dates directly to our resort
            concierge on WhatsApp or call us for instant group and couple
            itineraries.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Quick Inquiry Form -> WhatsApp */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-7 sm:p-9">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F2EB]">
              Quick WhatsApp Inquiry
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#B7C2BA]">
              Fill in your details below to launch a pre-formatted WhatsApp chat
              with our booking desk.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]"
                >
                  Your Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-xl border border-[#F5F2EB]/15 bg-[#070D0A]/80 px-4 py-3.5 text-sm text-[#F5F2EB] placeholder-[#B7C2BA]/45 outline-none transition-colors focus:border-[#D99B26]"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkin-date"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Check-in Date</span>
                  </label>
                  <input
                    id="checkin-date"
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F5F2EB]/15 bg-[#070D0A]/80 px-4 py-3.5 text-sm text-[#F5F2EB] outline-none transition-colors focus:border-[#D99B26] [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guests-count"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]"
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>Guests Count</span>
                  </label>
                  <input
                    id="guests-count"
                    type="number"
                    min={1}
                    max={100}
                    required
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F5F2EB]/15 bg-[#070D0A]/80 px-4 py-3.5 text-sm text-[#F5F2EB] outline-none transition-colors focus:border-[#D99B26]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="stay-preference"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]"
                >
                  Stay Preference
                </label>
                <select
                  id="stay-preference"
                  value={stayPreference}
                  onChange={(e) => setStayPreference(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#F5F2EB]/15 bg-[#070D0A]/80 px-4 py-3.5 text-sm text-[#F5F2EB] outline-none transition-colors focus:border-[#D99B26]"
                >
                  {ACCOMMODATIONS.map((stay) => (
                    <option key={stay.id} value={stay.name}>
                      {stay.name} — {stay.subtitle}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="amber-glow-btn mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D99B26] px-6 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#070D0A] cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send Inquiry via WhatsApp</span>
              </button>
            </form>
          </div>

          {/* Direct Contact + Dark-Mode Google Map */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Direct Contact Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={RESORT_INFO.phoneHref}
                className="group flex items-center gap-4 rounded-2xl border border-[#F5F2EB]/10 bg-[#0C1712] p-5 transition-colors hover:border-[#D99B26]/50"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#10281E] text-[#D99B26] transition-transform group-hover:scale-105">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B7C2BA]">
                    Call Reservations
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-[#F5F2EB]">
                    {RESORT_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  "Hello Dandeli Kalivana Resort! I have a question about booking a stay."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[#F5F2EB]/10 bg-[#0C1712] p-5 transition-colors hover:border-[#D99B26]/50"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#10281E] text-[#D99B26] transition-transform group-hover:scale-105">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B7C2BA]">
                    WhatsApp Desk
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-[#F5F2EB]">
                    Instant Chat
                  </p>
                </div>
              </a>
            </div>

            {/* Embedded Dark-Mode Google Map */}
            <div className="relative flex-1 min-h-[340px] overflow-hidden rounded-3xl border border-[#F5F2EB]/12 bg-[#0C1712]">
              <iframe
                title="Dandeli Kalivana Resort Location Map"
                src={RESORT_INFO.mapsEmbedUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="dark-map-filter h-full w-full min-h-[340px] border-0"
              />
              {/* Floating Location Card Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-[#F5F2EB]/15 bg-[#070D0A]/90 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D99B26]" />
                  <span className="text-xs text-[#F5F2EB]">
                    {RESORT_INFO.location}
                  </span>
                </div>
                <a
                  href={RESORT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="cta"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D99B26] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#070D0A] transition-transform hover:scale-105"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
