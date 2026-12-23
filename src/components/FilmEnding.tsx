"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import FilmToggle from "@/components/FilmToggle";

/* Nearly full-screen silent film behind the last words of a page. The film loads and plays only
   once it's on screen, and stays a still for anyone who prefers reduced motion. */
export default function FilmEnding({
  src,
  phoneSrc,
  poster,
  children,
}: {
  src: string;
  /* Smaller file for phones, cropped to the part a tall screen shows. */
  phoneSrc?: string;
  poster: string;
  children: React.ReactNode;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = video.current!;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
      else if (!stopped.current) el.play().catch(() => {});
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const el = video.current!;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <section
      aria-labelledby="ending"
      className="relative flex min-h-[85svh] items-center overflow-hidden bg-[#0a0704]"
    >
      <Image src={poster} alt="" fill sizes="100vw" quality={90} className="object-cover" />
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
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-black/60 to-bg" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-28 text-center">{children}</div>
      <FilmToggle playing={playing} onClick={toggle} className="bottom-6 right-6 md:right-10" />
    </section>
  );
}
