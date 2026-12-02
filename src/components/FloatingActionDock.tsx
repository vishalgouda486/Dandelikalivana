"use client";

import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, RESORT_INFO } from "@/data/resort";

export default function FloatingActionDock() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Dandeli Kalivana Resort! I would like to inquire about a stay."
  );

  return (
    <div
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex items-center gap-2 rounded-full border border-[#D99B26]/35 bg-[#070D0A]/85 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl"
      aria-label="Quick Contact Actions"
    >
      {/* Direct Call */}
      <a
        href={RESORT_INFO.phoneHref}
        aria-label={`Call ${RESORT_INFO.name} at ${RESORT_INFO.phoneDisplay}`}
        className="group flex h-11 items-center gap-2 rounded-full border border-[#F5F2EB]/10 bg-[#10281E]/80 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F2EB] transition-all duration-300 hover:border-[#D99B26]/60 hover:text-[#D99B26]"
      >
        <Phone className="h-4 w-4 text-[#D99B26] transition-transform group-hover:scale-110" />
        <span className="hidden sm:inline">Call</span>
      </a>

      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dandeli Kalivana Resort on WhatsApp"
        className="amber-glow-btn relative flex h-11 items-center gap-2 rounded-full bg-[#D99B26] px-4 sm:px-5 text-xs font-bold uppercase tracking-[0.14em] text-[#070D0A]"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#070D0A] opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#070D0A]" />
        </span>
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
