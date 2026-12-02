"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Music, Utensils, Trophy, Waves } from "lucide-react";
import { AMENITIES } from "@/data/resort";

gsap.registerPlugin(ScrollTrigger);

const AMENITY_ICONS = [Waves, Music, Flame, Trophy, Utensils];

export default function AmenitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".amenity-card", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".amenities-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="amenities"
      className="relative overflow-hidden bg-[#070D0A] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#D99B26]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D99B26]">
            On-Site Resort Experiences
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#F5F2EB]">
            Evenings of Fire,{" "}
            <span className="italic text-[#D99B26]">Rhythm &amp; Malnad</span>{" "}
            Flavors
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B7C2BA]">
            When the sun dips behind the Western Ghats, Kalivana comes alive
            with poolside twilight, DJ rain dance, crackling bonfires, and
            unlimited traditional Malnad hospitality.
          </p>
        </div>

        <div className="amenities-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {AMENITIES.map((amenity, idx) => {
            const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length];
            const spanClass =
              idx < 2 ? "lg:col-span-3" : "lg:col-span-2";

            return (
              <article
                key={amenity.id}
                data-spotlight
                className={`amenity-card group relative min-h-[340px] overflow-hidden rounded-2xl border border-[#F5F2EB]/10 ${spanClass}`}
              >
                <Image
                  src={amenity.image}
                  alt={amenity.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.65]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D0A] via-[#070D0A]/55 to-transparent" />

                <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D99B26]/40 bg-[#070D0A]/75 text-[#D99B26] backdrop-blur-md">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="mt-16">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
                      {amenity.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#F5F2EB]">
                      {amenity.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B7C2BA]">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
