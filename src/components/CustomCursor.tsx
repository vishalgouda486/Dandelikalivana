"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced) return;

    const enableTimer = setTimeout(() => setEnabled(true), 0);

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      gsap.to([ring, dot], { opacity: 1, duration: 0.2, overwrite: "auto" });
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [data-cursor]"
      );
      if (!target) {
        setLabel("");
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(217, 155, 38, 0.55)",
          backgroundColor: "transparent",
          duration: 0.25,
        });
        return;
      }

      const cursorType = target.dataset.cursor || "cta";
      if (cursorType === "explore") {
        setLabel("Explore");
        gsap.to(ring, {
          scale: 2.1,
          borderColor: "rgba(217, 155, 38, 0.9)",
          backgroundColor: "rgba(217, 155, 38, 0.14)",
          duration: 0.28,
        });
      } else {
        setLabel("");
        gsap.to(ring, {
          scale: 1.55,
          borderColor: "rgba(217, 155, 38, 0.95)",
          backgroundColor: "rgba(217, 155, 38, 0.1)",
          duration: 0.25,
        });
      }
    };

    const onLeave = () => {
      gsap.to([ring, dot], { opacity: 0, duration: 0.25 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      clearTimeout(enableTimer);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] flex h-9 w-9 items-center justify-center rounded-full border border-[#D99B26]/60 shadow-[0_0_20px_rgba(217,155,38,0.22)] will-change-transform"
      >
        {label && (
          <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#F5F2EB]">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[91] h-1.5 w-1.5 rounded-full bg-[#D99B26] will-change-transform"
      />
    </>
  );
}
