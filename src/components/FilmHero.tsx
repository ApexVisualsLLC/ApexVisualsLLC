"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import FilmToggle from "@/components/FilmToggle";

/* Full-screen silent film behind a headline. The poster is a real image, so the first paint and
   anyone who prefers reduced motion get a finished still. The film only loads after the page
   is up, and the button lets anyone stop it. */
export default function FilmHero({
  src,
  phoneSrc,
  poster,
  alt,
  height = "min-h-[100svh]",
  shade = "bg-gradient-to-t from-bg via-black/35 to-black/45",
  children,
}: {
  src: string;
  /* Smaller file for phones, cropped to the part a tall screen shows. */
  phoneSrc?: string;
  poster: string;
  alt: string;
  height?: string;
  /* The darkening over the film that keeps the words readable. */
  shade?: string;
  children: React.ReactNode;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* Rests while it's scrolled out of view, so the rest of the page stays smooth. */
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
      else if (!stopped.current) el.play().catch(() => {});
    });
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
    <section className={`relative -mt-20 flex ${height} items-end overflow-hidden bg-[#0a0704]`}>
      <Image src={poster} alt={alt} fill priority sizes="100vw" quality={90} className="object-cover object-[54%_center] md:object-center" />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          started ? "opacity-100" : "opacity-0"
        }`}
      >
        {phoneSrc && <source media="(max-width: 639px)" src={phoneSrc} type="video/mp4" />}
        <source src={src} type="video/mp4" />
      </video>
      <div className={`absolute inset-0 ${shade}`} />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-10 md:pb-24">
        {children}
      </div>
      <FilmToggle playing={playing} onClick={toggle} className="bottom-6 right-6 md:right-10" />
    </section>
  );
}
