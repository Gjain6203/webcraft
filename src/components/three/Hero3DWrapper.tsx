"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useSyncExternalStore } from "react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16]">
      <Image
        src="/images/hero/hero-digital-experience.webp"
        alt="Webcraft05 Digital Experiences"
        fill
        className="object-cover"
        priority
      />
    </div>
  ),
});

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function Hero3DWrapper() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  if (prefersReducedMotion) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16]">
        <Image
          src="/images/hero/hero-digital-experience.webp"
          alt="Webcraft05 Digital Experiences"
          fill
          className="object-cover"
          priority
        />
      </div>
    );
  }

  return <HeroCanvas />;
}

