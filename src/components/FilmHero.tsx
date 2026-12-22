"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import FilmToggle from "@/components/FilmToggle";

/* Full-screen silent film behind a headline. The poster is a real image, so the first paint and
   anyone who prefers reduced motion get a finished still. The film only loads after the page
   is up, and the button lets anyone stop it. */
export default function FilmHero({
  src,
  poster,
  alt,
  height = "min-h-[100svh]",
  shade = "bg-gradient-to-t from-bg via-black/35 to-black/45",
  children,
}: {
  src: string;
  poster: string;
  alt: string;
  height?: string;
  /* The darkening over the film that keeps the words readable. */
  shade?: string;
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
    <section className={`relative -mt-20 flex ${height} items-end overflow-hidden bg-[#0a0704]`}>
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
      <div className={`absolute inset-0 ${shade}`} />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-10 md:pb-24">
        {children}
      </div>
      <FilmToggle playing={playing} onClick={toggle} className="bottom-6 right-6 md:right-10" />
    </section>
  );
}
