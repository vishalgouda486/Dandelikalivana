"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, MessageCircle, Sparkles } from "lucide-react";
import { MEDIA_ASSETS } from "@/data/assets";
import { buildWhatsAppUrl } from "@/data/resort";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  introFinished: boolean;
}

export default function HeroSection({ introFinished }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 20,
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!introFinished || !contentRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lines = contentRef.current.querySelectorAll(".kinetic-line");
    const reveals = contentRef.current.querySelectorAll(".hero-reveal");

    gsap.fromTo(
      lines,
      { yPercent: 110, skewY: 2.5, opacity: 0 },
      {
        yPercent: 0,
        skewY: 0,
        opacity: 1,
        duration: 1.05,
        stagger: 0.14,
        ease: "power4.out",
      }
    );

    gsap.fromTo(
      reveals,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.1,
        delay: 0.2,
        ease: "power3.out",
      }
    );
  }, [introFinished]);

  const bookHref = buildWhatsAppUrl(
    "Hello Dandeli Kalivana Resort! I would like to book a stay and know more about your rafting & stay packages."
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070D0A] pt-24 pb-20"
    >
      {/* Parallax Dark Jungle & Twilight Resort Backdrop */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10 will-change-transform"
      >
        <Image
          src={MEDIA_ASSETS.hero.background}
          alt="Dandeli Kalivana Resort cottages and swimming pool at twilight surrounded by Western Ghats hills"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.48] contrast-[1.08]"
        />
      </div>

      {/* Layered atmospheric gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070D0A]/85 via-[#070D0A]/35 to-[#070D0A]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,40,30,0.65),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(217,155,38,0.14),transparent_50%)]" />

      {/* Hero Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 text-center"
      >
        <div className="hero-reveal mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D99B26]/35 bg-[#10281E]/65 px-4 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#D99B26]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D99B26]">
            Dandeli • Western Ghats, Karnataka
          </span>
        </div>

        {/* Kinetic Masked Editorial Headline */}
        <h1 className="mx-auto max-w-4xl font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-medium leading-[1.06] tracking-tight text-[#F5F2EB]">
          <span className="block overflow-hidden">
            <span className="kinetic-line block">
              Where the Wild{" "}
              <span className="italic text-[#D99B26]">Kali River</span>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="kinetic-line block">Meets Untamed Luxury.</span>
          </span>
        </h1>

        <p className="hero-reveal mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#B7C2BA]">
          Retreat into the heart of Dandeli&apos;s emerald rainforest at{" "}
          <strong className="font-medium text-[#F5F2EB]">
            Dandeli Kalivana Resort
          </strong>
          . Private forest cottages, thrilling Grade III white-water rafting,
          authentic Malnad feasts, and starlit fire camping nights.
        </p>

        {/* Dual Magnetic CTAs */}
        <div className="hero-reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton className="w-full sm:w-auto">
            <a
              href={bookHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="cta"
              className="amber-glow-btn inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#D99B26] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#070D0A]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book via WhatsApp</span>
            </a>
          </MagneticButton>

          <MagneticButton className="w-full sm:w-auto">
            <a
              href="#adventures"
              data-cursor="cta"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#F5F2EB]/25 bg-[#10281E]/55 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F5F2EB] backdrop-blur-md transition-all duration-300 hover:border-[#D99B26] hover:bg-[#10281E]"
            >
              <span>Explore Adventures</span>
              <ArrowDownRight className="h-4 w-4 text-[#D99B26] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </MagneticButton>
        </div>

        {/* Subtle Luxury Highlights Bar */}
        <div className="hero-reveal mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 border-t border-[#F5F2EB]/10 pt-8 sm:grid-cols-4">
          {[
            { label: "White-Water Rafting", value: "Grade II & III" },
            { label: "Forest Sanctuaries", value: "5 Stay Styles" },
            { label: "Kali Tiger Reserve", value: "Jungle Safaris" },
            { label: "Malnad Dining", value: "Veg & Non-Veg" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-lg sm:text-xl font-semibold text-[#D99B26]">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#B7C2BA]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
