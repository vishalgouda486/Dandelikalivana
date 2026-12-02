"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import { NEARBY_ATTRACTIONS } from "@/data/resort";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function AttractionsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".attraction-card", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".attractions-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="attractions"
      className="relative bg-[#070D0A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D99B26]">
              Explore Dandeli Sightseeing
            </span>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EB]">
              Iconic Landmarks Near{" "}
              <span className="italic text-[#D99B26]">Kalivana</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B7C2BA]">
            Pair your resort stay with Dandeli&apos;s most photographed caves,
            limestone gorges, wildlife parks, and Western Ghats viewpoints.
          </p>
        </div>

        <div className="attractions-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NEARBY_ATTRACTIONS.map((spot) => (
            <TiltCard key={spot.id} maxTilt={5} className="attraction-card">
              <article
                data-cursor="explore"
                data-spotlight
                className="group h-full overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#0C1712] transition-colors duration-300 hover:border-[#D99B26]/45"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={spot.image}
                    alt={spot.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1712] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#070D0A]/80 px-2.5 py-1 text-[10px] font-medium text-[#D99B26] backdrop-blur-md">
                    <MapPin className="h-3 w-3" />
                    <span>{spot.distance}</span>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
                    {spot.highlight}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-medium text-[#F5F2EB]">
                    {spot.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B7C2BA]">
                    {spot.description}
                  </p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
