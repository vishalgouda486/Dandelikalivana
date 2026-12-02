"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Waves, MessageCircle, ArrowRight } from "lucide-react";
import { ADVENTURES, buildWhatsAppUrl } from "@/data/resort";

gsap.registerPlugin(ScrollTrigger);

export default function AdventuresSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".adventure-card");
      cards.forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const adventureWaHref = buildWhatsAppUrl(
    "Hello Dandeli Kalivana Resort! I want to inquire about Kali River white-water rafting and Dandeli adventure activities."
  );

  return (
    <section
      ref={sectionRef}
      id="adventures"
      className="relative bg-gradient-to-b from-[#070D0A] via-[#0B1812] to-[#070D0A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/30 bg-[#10281E]/70 px-3.5 py-1.5">
                <Waves className="h-3.5 w-3.5 text-[#D99B26]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D99B26]">
                  Dandeli Water &amp; Jungle Expeditions
                </span>
              </div>

              <h2 className="mt-5 font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F5F2EB]">
                Tame the Rapids.{" "}
                <span className="italic text-[#D99B26]">
                  Track the Wild.
                </span>
              </h2>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#B7C2BA]">
                Dandeli is Karnataka&apos;s undisputed adventure capital. From
                heart-pounding Grade II &amp; III white-water rafting on the Kali
                River to silent dawn safaris inside the Kali Tiger Reserve, every
                hour here pulses with raw nature.
              </p>

              {/* Highlight Box */}
              <div className="mt-8 rounded-2xl border border-[#F5F2EB]/10 bg-[#10281E]/45 p-6 backdrop-blur-md">
                <div className="flex items-start gap-3.5">
                  <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#D99B26]" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#F5F2EB]">
                      Certified Safety &amp; Local Guides
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#B7C2BA]">
                      All river and forest excursions are coordinated by trained
                      local naturalists and river-rescue professionals—safe for
                      first-timers, families, and non-swimmers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={adventureWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="amber-glow-btn inline-flex items-center gap-2.5 rounded-full bg-[#D99B26] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#070D0A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Customize Your Adventure</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Staggered Adventure Cards Right Column */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            {ADVENTURES.map((adv, index) => (
              <article
                key={adv.id}
                className="adventure-card group relative overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#0A1410] transition-all duration-500 hover:border-[#D99B26]/40"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  {/* Image */}
                  <div className="relative h-56 sm:h-auto sm:col-span-5 overflow-hidden">
                    <Image
                      src={adv.image}
                      alt={adv.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0A1410]/70 hidden sm:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1410] to-transparent sm:hidden" />

                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#070D0A]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D99B26] backdrop-blur-md">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="sm:col-span-7 flex flex-col justify-center p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D99B26]">
                        {adv.tag}
                      </span>
                      <span className="text-[#F5F2EB]/25">•</span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B7C2BA]">
                        {adv.intensity}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#F5F2EB] transition-colors group-hover:text-[#D99B26]">
                      {adv.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#B7C2BA]">
                      {adv.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
