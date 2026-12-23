"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import FilmToggle from "@/components/FilmToggle";

/* A short silent film in the same rounded frame as the photo slideshow. It loads and plays only
   while it is on screen. Anyone who prefers reduced motion gets the still until they press play. */
export default function FilmFrame({
  src,
  phoneSrc,
  poster,
  alt,
}: {
  src: string;
  /* Smaller file for phones. */
  phoneSrc?: string;
  poster: string;
  alt: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const el = video.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
      <Image src={poster} alt={alt} fill sizes="(min-width: 1280px) 1200px, 100vw" quality={90} className="object-cover" />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      >
        {phoneSrc && <source media="(max-width: 639px)" src={phoneSrc} type="video/mp4" />}
        <source src={src} type="video/mp4" />
      </video>
      <FilmToggle playing={playing} onClick={toggle} className="bottom-4 right-4" />
    </div>
  );
}
