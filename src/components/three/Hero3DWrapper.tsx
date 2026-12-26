"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/40">
      <div className="h-24 w-24 animate-pulse rounded-full bg-sky-500/20" />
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
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/40 p-8">
        <div className="h-32 w-32 rounded-2xl border border-sky-400/30 bg-sky-500/10" />
      </div>
    );
  }

  return <HeroCanvas />;
}

