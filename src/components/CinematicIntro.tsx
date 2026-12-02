"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { SkipForward, Waves } from "lucide-react";
import { MEDIA_ASSETS } from "@/data/assets";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isDone, setIsDone] = useState(false);
  const hasTriggeredRef = useRef(false);

  const triggerTransition = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    const overlay = overlayRef.current;
    const content = contentRef.current;

    if (!overlay) {
      setIsDone(true);
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsDone(true);
        onComplete();
      },
    });

    if (content) {
      tl.to(content, {
        scale: 1.08,
        opacity: 0,
        duration: 0.55,
        ease: "power3.inOut",
      });
    }

    // Iris/curtain wipe + scale morph into the Hero section
    tl.to(
      overlay,
      {
        clipPath: "circle(0% at 50% 50%)",
        scale: 1.04,
        duration: 1.05,
        ease: "power4.inOut",
      },
      "-=0.25"
    );
  }, [onComplete]);

  useEffect(() => {
    // Ensure inline autoplay on strict mobile browsers (iOS Safari / Android Chrome)
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }

    // Animate progress bar over 4.5 seconds
    if (progressRef.current) {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 4.5, ease: "none" }
      );
    }

    // Auto-transition after 4.5 seconds
    const timer = setTimeout(() => {
      triggerTransition();
    }, 4500);

    return () => clearTimeout(timer);
  }, [triggerTransition]);

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: "circle(150% at 50% 50%)" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070D0A] overflow-hidden"
      aria-label="Cinematic white-water rafting intro"
    >
      {/* Live-action white-water rafting video with local fallback */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={MEDIA_ASSETS.intro.posterImage}
        onEnded={triggerTransition}
        className="absolute inset-0 h-full w-full object-cover scale-105 brightness-90"
      >
        {/* Swap primaryVideo in src/data/assets.ts or drop your file at public/videos/intro-rafting.mp4 */}
        <source src={MEDIA_ASSETS.intro.localFallbackVideo} type="video/mp4" />
        <source src={MEDIA_ASSETS.intro.primaryVideo} type="video/mp4" />
      </video>

      {/* Atmospheric dark luxury jungle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070D0A] via-[#070D0A]/45 to-[#070D0A]/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#070D0A_100%)]" />

      {/* Center brand preview */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D99B26]/40 bg-[#070D0A]/60 px-4 py-1.5 backdrop-blur-md">
          <Waves className="h-3.5 w-3.5 text-[#D99B26]" />
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D99B26]">
            Kali River Rapids • Dandeli
          </span>
        </div>

        <p className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-wide text-[#F5F2EB]">
          Dandeli Kalivana Resort
        </p>
        <p className="mt-3 max-w-md text-xs sm:text-sm uppercase tracking-[0.25em] text-[#B7C2BA]">
          Entering the Untamed Western Ghats
        </p>

        {/* 4.5s progress indicator */}
        <div className="mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-[#F5F2EB]/15">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#D99B26] to-[#F5F2EB]"
          />
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={triggerTransition}
        className="group absolute bottom-8 right-6 sm:bottom-10 sm:right-10 z-20 inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/25 bg-[#070D0A]/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F2EB] backdrop-blur-md transition-all hover:border-[#D99B26] hover:bg-[#10281E]/90 hover:text-[#D99B26] cursor-pointer"
      >
        <span>Skip Intro</span>
        <SkipForward className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
