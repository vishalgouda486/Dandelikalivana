"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Waves,
  MessageCircle,
  Sparkles,
  Flame,
  ShieldCheck,
  ArrowRight,
  Compass,
} from "lucide-react";
import {
  WATER_SPORTS_ADVENTURES,
  EXPERIENCE_TABS,
  CATEGORIZED_EXPERIENCES,
  buildWhatsAppUrl,
  type ExperienceCategoryKey,
} from "@/data/resort";
import { MEDIA_ASSETS } from "@/data/assets";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function AdventuresSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const horizontalWrapperRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<ExperienceCategoryKey>("all");

  // Pinned Horizontal Scroll Gallery on both Desktop & Mobile
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const wrapper = horizontalWrapperRef.current;
      const track = horizontalTrackRef.current;
      if (!wrapper || !track) return;

      const getScrollAmount = () =>
        -(track.scrollWidth - wrapper.clientWidth + 40);

      const cards = gsap.utils.toArray<HTMLElement>(
        track.querySelectorAll(".h-adventure-card")
      );

      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top 12%",
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!cards.length) return;
            const activeIdx = Math.min(
              cards.length - 1,
              Math.floor(self.progress * cards.length)
            );
            cards.forEach((card, idx) => {
              if (idx === activeIdx) {
                card.classList.add("mobile-active");
              } else {
                card.classList.remove("mobile-active");
              }
            });
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate filtered cards when tab changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll(".exp-filter-card");
    gsap.fromTo(
      cards,
      { y: 24, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.05,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [activeTab]);

  const filteredExperiences =
    activeTab === "all"
      ? CATEGORIZED_EXPERIENCES
      : CATEGORIZED_EXPERIENCES.filter((item) => item.category === activeTab);

  const raftingHref = buildWhatsAppUrl(
    "Hello Dandeli Kalivana Resort! I want to book Kali River White Water Rafting (Grade II & III Rapids) and check package availability."
  );

  return (
    <section
      ref={sectionRef}
      id="adventures"
      className="relative bg-gradient-to-b from-[#070D0A] via-[#0B1812] to-[#070D0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Intro */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/35 bg-[#10281E]/75 px-4 py-1.5">
              <Waves className="h-3.5 w-3.5 text-[#D99B26]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D99B26]">
                The Kali River &amp; Dandeli Wilds
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-medium text-[#F5F2EB]">
              Tame the Rapids.{" "}
              <span className="italic text-[#D99B26]">Track the Wild.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#B7C2BA]">
            Dandeli is Karnataka&apos;s undisputed adventure capital—anchored by
            world-class Kali River white-water rafting, forest zip-lines, and
            wildlife safaris.
          </p>
        </div>

        {/* MAIN ATTRACTION SPOTLIGHT: Full-Width Hero Card for White Water Rafting */}
        <article
          data-cursor="explore"
          data-spotlight
          className="group relative mb-20 overflow-hidden rounded-3xl border border-[#D99B26]/40 bg-[#0A1410] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image Half */}
            <div className="relative min-h-[320px] lg:min-h-[460px] lg:col-span-7 overflow-hidden">
              <Image
                src={MEDIA_ASSETS.activities.rafting}
                alt="Kali River White Water Rafting Grade II and III rapids at Dandeli Kalivana Resort"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1410] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0A1410]/20 lg:to-[#0A1410]" />

              {/* Most Popular Experience Badge */}
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#D99B26]/60 bg-[#070D0A]/85 px-4 py-1.5 backdrop-blur-md">
                <Flame className="h-3.5 w-3.5 text-[#D99B26]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D99B26]">
                  Most Popular Experience
                </span>
              </div>
            </div>

            {/* Content Half */}
            <div className="lg:col-span-5 flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D99B26]">
                Main Attraction Spotlight • Grade II &amp; III
              </span>
              <h3 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-tight text-[#F5F2EB]">
                Kali River White Water Rafting
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B7C2BA]">
                Paddle through 9 kilometers of roaring Grade II &amp; III
                emerald rapids flanked by untouched Western Ghats jungle. Led by
                certified river-rescue guides with international-grade life
                jackets and helmets—safe and unforgettable even for first-timers.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F2EB]/15 bg-[#10281E]/70 px-3.5 py-1.5 text-xs text-[#F5F2EB]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D99B26]" />
                  Certified Guides &amp; Gear
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F2EB]/15 bg-[#10281E]/70 px-3.5 py-1.5 text-xs text-[#F5F2EB]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D99B26]" />
                  Non-Swimmer Friendly
                </span>
              </div>

              <div className="mt-8">
                <MagneticButton>
                  <a
                    href={raftingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="cta"
                    className="amber-glow-btn inline-flex items-center gap-2.5 rounded-full bg-[#D99B26] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#070D0A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book Rafting on WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* PINNED HORIZONTAL SCROLL GALLERY: Outdoor Water Sports & Thrills */}
      <div
        ref={horizontalWrapperRef}
        className="relative overflow-hidden py-8"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-8 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D99B26]">
              Horizontal Showcase • Scroll to Glide
            </span>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-4xl font-medium text-[#F5F2EB]">
              Outdoor Water Sports &amp; Canopy Thrills
            </h3>
          </div>
          <span className="hidden lg:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B7C2BA]">
            <Compass className="h-4 w-4 text-[#D99B26]" />
            <span>{WATER_SPORTS_ADVENTURES.length} River &amp; Sky Adventures</span>
          </span>
          <span className="inline-flex lg:hidden items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D99B26]">
            <span>Swipe</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div
          ref={horizontalTrackRef}
          className="flex gap-5 sm:gap-6 px-5 sm:px-8 overflow-visible pb-2 will-change-transform"
        >
          {WATER_SPORTS_ADVENTURES.map((adv, index) => (
            <article
              key={adv.id}
              data-cursor="explore"
              className="h-adventure-card group relative w-[78vw] sm:w-[380px] lg:w-[410px] shrink-0 overflow-hidden rounded-2xl border border-[#F5F2EB]/12 bg-[#0A1410] transition-all duration-500 hover:border-[#D99B26]/50"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={adv.image}
                  alt={adv.alt}
                  fill
                  sizes="(max-width: 640px) 84vw, 410px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1410] via-[#0A1410]/20 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-[#070D0A]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D99B26] backdrop-blur-md">
                  0{index + 1} • {adv.intensity}
                </span>
              </div>

              <div className="p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
                  {adv.tag}
                </span>
                <h4 className="mt-1.5 font-serif text-2xl font-medium text-[#F5F2EB] group-hover:text-[#D99B26] transition-colors">
                  {adv.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B7C2BA]">
                  {adv.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* INTERACTIVE CATEGORIZED EXPERIENCES (Animated Tabs & Filters) */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-20">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D99B26]">
            Complete Dandeli Directory
          </span>
          <h3 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EB]">
            Explore Every Resort &amp; Jungle Experience
          </h3>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Dandeli Experience Categories"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {EXPERIENCE_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#D99B26] text-[#070D0A] shadow-[0_0_24px_rgba(217,155,38,0.35)]"
                    : "border border-[#F5F2EB]/15 bg-[#10281E]/45 text-[#B7C2BA] hover:border-[#D99B26]/50 hover:text-[#F5F2EB]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Filtered Experiences Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredExperiences.map((item) => (
            <article
              key={item.id}
              data-cursor="explore"
              data-spotlight
              className="exp-filter-card group overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#0A1410] transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B26]/45"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1410] via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#070D0A]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D99B26] backdrop-blur-md">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D99B26]">
                  {item.badge}
                </p>
                <h4 className="mt-1 font-serif text-2xl font-medium text-[#F5F2EB]">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B7C2BA]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
