"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* Full-screen silent film behind a headline. The poster is a real image, so the first paint and
   anyone who prefers reduced motion get a finished still. The film only loads after the page
   is up, and the button lets anyone stop it. */
export default function FilmHero({
  src,
  poster,
  alt,
  children,
}: {
  src: string;
  poster: string;
  alt: string;
  children: React.ReactNode;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.current?.play().catch(() => {});
  }, []);

  function toggle() {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <section className="relative -mt-20 flex min-h-[100svh] items-end overflow-hidden bg-[#0a0704]">
      <Image src={poster} alt={alt} fill priority sizes="100vw" quality={90} className="object-cover object-[54%_center] md:object-center" />
      <video
        ref={video}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-black/35 to-black/45" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-10 md:pb-24">
        {children}
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute bottom-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-fg/40 bg-black/30 text-fg transition-colors hover:bg-black/60 md:right-10"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </section>
  );
}
