"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Automatically illuminates, glows, and scales cards/photos as they pass
 * through the center of the phone screen—bringing desktop hover magic to mobile.
 */
export default function MobileScrollSpotlight() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(max-width: 1023px), (pointer: coarse)", () => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-spotlight]");
      targets.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 68%",
          end: "bottom 32%",
          toggleClass: { targets: el, className: "mobile-active" },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
