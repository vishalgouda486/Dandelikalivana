"use client";

import { useState, useEffect } from "react";
import { Menu, X, Compass, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, RESORT_INFO } from "@/data/resort";

const NAV_LINKS = [
  { label: "Stays", href: "#stays" },
  { label: "Adventures", href: "#adventures" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const planStayHref = buildWhatsAppUrl(
    "Hello Dandeli Kalivana Resort! I would like to plan a stay and inquire about packages."
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-nav py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
          : "bg-gradient-to-b from-[#070D0A]/85 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={RESORT_INFO.name}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B26]/40 bg-[#10281E]/80 transition-transform duration-300 group-hover:scale-105">
            <Compass className="h-5 w-5 text-[#D99B26]" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#F5F2EB] leading-none">
              Dandeli Kalivana
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.28em] text-[#D99B26]">
              Resort • Karnataka
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs font-medium uppercase tracking-[0.2em] text-[#B7C2BA] transition-colors duration-300 hover:text-[#F5F2EB] after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-0 after:bg-[#D99B26] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={planStayHref}
            target="_blank"
            rel="noopener noreferrer"
            className="amber-glow-btn hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D99B26] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#070D0A]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Plan Your Stay</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F2EB]/15 bg-[#10281E]/60 text-[#F5F2EB] lg:hidden cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F5F2EB]/10 bg-[#070D0A]/95 backdrop-blur-xl px-6 py-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#F5F2EB]/10 pb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#F5F2EB] hover:text-[#D99B26]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={planStayHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="amber-glow-btn mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#D99B26] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#070D0A]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Plan Your Stay on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
