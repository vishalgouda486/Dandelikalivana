"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/resort";

gsap.registerPlugin(ScrollTrigger);

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bento-item", {
        scale: 0.94,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".bento-grid",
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
      id="gallery"
      className="relative bg-[#0A130F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#D99B26]">
              <Camera className="h-3.5 w-3.5" />
              <span>Happy Guests &amp; Activity Gallery</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#F5F2EB]">
              Moments at <span className="italic text-[#D99B26]">Kalivana</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#B7C2BA]">
            Splash-filled Kali River rapids, lantern-lit forest evenings, and
            unfiltered joy shared by travelers from across India.
          </p>
        </div>

        {/* Bento / Masonry Grid */}
        <div className="bento-grid grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[220px]">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-spotlight
              onClick={() => setActiveItem(item)}
              className={`bento-item group relative min-h-[230px] md:min-h-0 overflow-hidden rounded-2xl border border-[#F5F2EB]/10 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D99B26] ${item.spanClass}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D0A]/90 via-[#070D0A]/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F2EB]/20 bg-[#070D0A]/65 text-[#F5F2EB] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </div>

              <div className="absolute bottom-4 left-5 right-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D99B26]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-[#F5F2EB]">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070D0A]/92 p-4 backdrop-blur-lg"
          onClick={() => setActiveItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#F5F2EB]/15 bg-[#0C1712]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#070D0A]/80 text-[#F5F2EB] hover:text-[#D99B26] cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-[55vh] sm:h-[68vh] w-full">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-4 border-t border-[#F5F2EB]/10">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D99B26]">
                  {activeItem.category}
                </span>
                <p className="font-serif text-2xl text-[#F5F2EB]">
                  {activeItem.title}
                </p>
              </div>
              <p className="text-xs text-[#B7C2BA]">{activeItem.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
