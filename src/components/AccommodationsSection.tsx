"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, MessageCircle, ArrowUpRight, Users } from "lucide-react";
import { ACCOMMODATIONS, buildWhatsAppUrl } from "@/data/resort";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function AccommodationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".stays-heading-line", {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".stay-card", {
        y: 45,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stays-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.fromTo(
        ".stay-image-reveal",
        { clipPath: "inset(14% 0% 14% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.05,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".stays-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stays"
      className="relative overflow-hidden bg-[#070D0A] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#10281E]/45 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D99B26]">
              Sanctuaries in the Wild
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium leading-tight text-[#F5F2EB]">
              <span className="block overflow-hidden">
                <span className="stays-heading-line block">
                  Handcrafted Stays Under the
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="stays-heading-line block italic text-[#D99B26]">
                  Rainforest Canopy
                </span>
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#B7C2BA]">
            From intimate forest-view luxury cottages to signature A-frame
            commando tents and group dormitories—every stay is curated for
            effortless comfort after a day on the Kali River.
          </p>
        </div>

        {/* Stays Grid with 3D Tilt Cards */}
        <div className="stays-grid grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
          {ACCOMMODATIONS.map((stay, idx) => {
            const spanClass = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
            const waUrl = buildWhatsAppUrl(stay.whatsappMessage);

            return (
              <TiltCard
                key={stay.id}
                maxTilt={4.5}
                className={`stay-card ${spanClass}`}
              >
                <article
                  data-cursor="explore"
                  data-spotlight
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#0C1712] transition-all duration-500 hover:border-[#D99B26]/45 hover:shadow-[0_24px_65px_rgba(0,0,0,0.75)]"
                >
                  {/* Image Wrapper with Clip-Path Reveal & Hover Zoom */}
                  <div className="stay-image-reveal relative h-64 sm:h-72 w-full overflow-hidden">
                    <Image
                      src={stay.image}
                      alt={stay.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1712] via-[#0C1712]/25 to-transparent" />

                    {/* Top Badge */}
                    <div className="absolute top-4 left-4 rounded-full border border-[#D99B26]/40 bg-[#070D0A]/75 px-3.5 py-1 backdrop-blur-md">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
                        {stay.badge}
                      </span>
                    </div>

                    {/* Ideal For Pill */}
                    <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#10281E]/85 px-3 py-1 text-[11px] font-medium text-[#F5F2EB] backdrop-blur-md">
                      <Users className="h-3 w-3 text-[#D99B26]" />
                      <span>{stay.idealFor}</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F2EB] transition-colors group-hover:text-[#D99B26]">
                        {stay.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#D99B26]/90">
                        {stay.subtitle}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-[#B7C2BA]">
                        {stay.description}
                      </p>

                      {/* Highlights */}
                      <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[#F5F2EB]/10 pt-4">
                        {stay.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs text-[#F5F2EB]/85"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#D99B26]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Check Availability CTA (No Pricing) */}
                    <div className="mt-7">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="cta"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D99B26]/50 bg-[#10281E]/75 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F5F2EB] transition-all duration-300 hover:bg-[#D99B26] hover:text-[#070D0A]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Check Availability</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
