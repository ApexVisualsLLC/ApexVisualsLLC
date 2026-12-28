"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const INTERVAL_MS = 5500;
const DIR = "/gallery/aerial/";

/* Finished 16:9 photos in their own color, grouped by shoot with the strongest first in each group.
   Strip location data before adding one. */
const groups = [
  {
    name: "Resort",
    photos: [
      { src: `${DIR}lazy-river-overhead.jpg`, alt: "Straight-down drone photo of a turquoise lazy river at a Utah water park", caption: "Lazy river from above" },
      { src: `${DIR}red-slide.jpg`, alt: "Drone photo of a red and white water slide in evening light with desert cliffs behind it", caption: "Water slide in evening light" },
      { src: `${DIR}park-overhead.jpg`, alt: "Straight-down drone photo of a full water park with pools, slides and a lazy river", caption: "Full park overview" },
      { src: `${DIR}lazy-river-clouds.jpg`, alt: "Drone photo of a lazy river and slide tower under big clouds", caption: "Lazy river with desert views" },
      { src: `${DIR}slide-tower.jpg`, alt: "Drone photo of racing slides and a slide tower from above", caption: "Racing slides and slide tower" },
      { src: `${DIR}cabins.jpg`, alt: "Drone photo of resort cabins with desert mountains behind them", caption: "Resort cabins" },
    ],
  },
  {
    name: "Track",
    photos: [
      { src: `${DIR}track-drift.jpg`, alt: "Drone photo of a car drifting around a race track corner with smoke behind it", caption: "Drifting at the track" },
      { src: `${DIR}race-track.jpg`, alt: "Drone photo of a full race track winding across the desert", caption: "The whole race track" },
    ],
  },
  {
    name: "Landscapes",
    photos: [
      { src: `${DIR}peak-first-light.jpg`, alt: "Drone photo of first light turning a mountain peak pink", caption: "First light on the peak" },
      { src: `${DIR}fall-road.jpg`, alt: "Drone photo of a dirt road through fall trees and low clouds", caption: "Fall road in the clouds" },
      { src: `${DIR}steam-train.jpg`, alt: "Drone photo of a steam train coming around a bend", caption: "Steam train" },
      { src: `${DIR}mine-snow.jpg`, alt: "Drone photo of an old mine building in a snowy canyon at sunrise", caption: "Old mine in the snow" },
    ],
  },
];

const photos = groups.flatMap((g) => g.photos);
/* Position of each group's first photo in the full list. */
const starts = groups.map((_, i) => groups.slice(0, i).reduce((n, g) => n + g.photos.length, 0));

const wrap = (i: number) => (i + photos.length) % photos.length;

export default function PhotoSlideshow() {
  const [active, setActive] = useState(0);
  /* Plays by itself until someone takes over. */
  const [auto, setAuto] = useState(true);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((i) => wrap(i + 1)), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [auto, active]);

  const go = (i: number) => {
    setAuto(false);
    setActive(wrap(i));
  };

  const arrow =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-fg/40 bg-black/45 text-fg backdrop-blur-sm transition-colors hover:border-fg hover:bg-fg hover:text-bg sm:h-12 sm:w-12";

  return (
    <div
      role="region"
      aria-roledescription="slideshow"
      aria-label="Aerial photos"
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        go(active + (e.key === "ArrowRight" ? 1 : -1));
      }}
    >
      <div
        className="relative aspect-video w-full touch-pan-y select-none overflow-hidden rounded-2xl bg-panel"
        onPointerDown={(e) => {
          swipe.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const from = swipe.current;
          swipe.current = null;
          if (!from) return;
          const dx = e.clientX - from.x;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - from.y)) go(active + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        {photos.map((photo, i) => {
          /* Only the photo on screen and its neighbors are loaded. */
          const near = i === active || i === wrap(active + 1) || i === wrap(active - 1);
          return (
            near && (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                aria-hidden={i !== active}
                fill
                quality={90}
                draggable={false}
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: i === active ? "scale(1.04)" : "scale(1)",
                  transition: "opacity 0.9s ease-in-out, transform 7s ease-out",
                }}
              />
            )
          );
        })}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/75 to-transparent" />
        <p className="pointer-events-none absolute bottom-4 left-4 font-serif text-base font-medium text-fg [text-shadow:0_1px_8px_rgb(0_0_0/0.7)] sm:bottom-5 sm:left-6 sm:text-lg" aria-live={auto ? "off" : "polite"}>
          {photos[active].caption}
        </p>
        <p className="pointer-events-none absolute bottom-4 right-4 text-sm text-fg/85 sm:bottom-5 sm:right-6">
          {active + 1} of {photos.length}
        </p>

        <button type="button" aria-label="Previous photo" onClick={() => go(active - 1)} className={`${arrow} left-3 sm:left-5`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" aria-label="Next photo" onClick={() => go(active + 1)} className={`${arrow} right-3 sm:right-5`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-3 sm:gap-6">
        {groups.map((group, g) => {
          const current = active >= starts[g] && active < starts[g] + group.photos.length;
          return (
            <div key={group.name} className="flex flex-col items-center">
              <div className="flex">
                {group.photos.map((photo, i) => (
                  <button
                    key={photo.src}
                    type="button"
                    aria-label={`Show ${photo.caption}`}
                    aria-current={starts[g] + i === active}
                    onClick={() => go(starts[g] + i)}
                    className="flex h-7 w-6 items-center justify-center"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${starts[g] + i === active ? "w-5 bg-fg" : "w-1.5 bg-fg/35"}`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label={`Go to ${group.name} photos`}
                onClick={() => go(starts[g])}
                className={`px-1 py-1.5 text-sm transition-colors ${current ? "text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {group.name}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
