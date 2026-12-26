"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface VideoShowcaseProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  priority?: boolean;
  playLabel?: string;
}

export function VideoShowcase({
  videoSrc,
  posterSrc,
  alt,
  priority = false,
  playLabel = "Play Video",
}: VideoShowcaseProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !playing) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && !el.paused) {
            el.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16]">
      {!playing ? (
        <>
          <Image
            src={posterSrc}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
            className="object-cover"
            priority={priority}
          />
          <div className="absolute inset-0 flex items-center justify-center bg-[#060B16]/25">
            <button
              type="button"
              onClick={() => {
                document.querySelectorAll("video").forEach((v) => {
                  if (!v.paused) v.pause();
                });
                setPlaying(true);
              }}
              aria-label={playLabel}
              className="inline-flex items-center gap-2 rounded-full border border-[#F8FAFC]/30 bg-[#060B16]/85 px-5 py-3 text-sm font-semibold text-[#F8FAFC] shadow-xl backdrop-blur-sm transition-transform hover:scale-105 hover:border-[#FF9D24] hover:text-[#FF9D24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Play className="h-4 w-4 fill-current text-[#FF9D24]" />
              {playLabel}
            </button>
          </div>
        </>
      ) : (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          controls
          playsInline
          poster={posterSrc}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

