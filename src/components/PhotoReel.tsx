"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Photo = {
  src: string;
  alt: string;
  /* Which part to keep when the photo is wider or taller than the 3:2 frame. */
  position?: string;
};

const W = "/gallery/work/";

/* Finished photos in their original color, strongest first. Every photo is shown in the same 3:2
   horizontal frame, so crop a tall photo from its original before adding it.
   Strip location data from a photo before adding it here. */
const photos: Photo[] = [
  { src: `${W}karts-corner.jpg`, alt: "Go-karts racing through a corner beside a barrier wall at West Desert Karting in Utah." },
  { src: "/gallery/slides-golden.jpg", alt: "Water slides at Jellystone Zion in golden evening light, seen from a drone.", position: "60% 50%" },
  { src: `${W}ridge-over-lake.jpg`, alt: "Person standing on a rocky ridge above a mountain lake in fall colors." },
  { src: `${W}race-car-black.jpg`, alt: "Black race car parked in the sun at a Utah race track." },
  { src: `${W}teton-truck.jpg`, alt: "Red pickup truck pulled over in golden grass below the Teton mountains." },
  { src: `${W}water-park-overhead.jpg`, alt: "Straight-down drone photo of the pools and slides at the Jellystone Zion water park." },
  { src: `${W}karts-dusk.jpg`, alt: "Two go-karts racing side by side at dusk at West Desert Karting." },
  { src: `${W}snow-sunset.jpg`, alt: "Three people standing in the snow as the sun sets behind a hill." },
  { src: `${W}track-building.jpg`, alt: "West Desert race control building with the track and mountains behind it, seen from a drone." },
  { src: `${W}desert-butte.jpg`, alt: "Low sun across the ridges of a desert butte, photographed from a drone." },
  { src: "/gallery/hammock-lake.jpg", alt: "Person relaxing in a hammock above a mountain lake." },
  { src: `${W}valley-sunset-wide.jpg`, alt: "Pink sunset over a mountain valley, photographed from a drone." },
  { src: `${W}badlands-wide.jpg`, alt: "Desert badlands photographed from high above." },
  { src: `${W}teton-glow.jpg`, alt: "First light turning the Teton peaks pink." },
];

/* Scroll position that centers a child in its scrolling row. */
const centerOf = (row: HTMLElement, i: number) => {
  const el = row.children[i] as HTMLElement;
  return el.offsetLeft - (row.clientWidth - el.clientWidth) / 2;
};

export default function PhotoReel() {
  const track = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; from: number } | null>(null);
  const [active, setActive] = useState(0);

  const go = (i: number) => {
    const row = track.current;
    if (!row) return;
    const next = (i + photos.length) % photos.length;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* Going around the end jumps instead of racing back past every photo. */
    const far = Math.abs(next - active) > 3;
    row.scrollTo({ left: centerOf(row, next), behavior: calm || far ? "instant" : "smooth" });
  };

  const onScroll = () => {
    const row = track.current;
    if (!row) return;
    const middle = row.scrollLeft + row.clientWidth / 2;
    const step = (row.children[1] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft;
    const first = row.children[0] as HTMLElement;
    const i = Math.round((middle - first.offsetLeft - first.clientWidth / 2) / step);
    setActive(Math.max(0, Math.min(photos.length - 1, i)));
  };

  /* Keep the matching small picture in view. Scrolls only the strip, never the page. */
  useEffect(() => {
    const row = thumbs.current;
    row?.scrollTo({ left: centerOf(row, active), behavior: "smooth" });
  }, [active]);

  /* Touch swipes natively. This lets a mouse drag the photos too. */
  const endDrag = () => {
    const row = track.current;
    const d = drag.current;
    drag.current = null;
    if (!row || !d) return;
    const moved = row.scrollLeft - d.left;
    const target =
      Math.abs(moved) < 40 ? d.from : Math.max(0, Math.min(photos.length - 1, d.from + Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved) / (row.children[0] as HTMLElement).clientWidth))));
    row.scrollTo({ left: centerOf(row, target), behavior: "smooth" });
    window.setTimeout(() => {
      if (!drag.current) row.style.scrollSnapType = "";
    }, 500);
  };

  const arrow =
    "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-fg/40 bg-black/50 text-fg backdrop-blur-sm transition-colors hover:border-fg hover:bg-fg hover:text-bg sm:flex";

  return (
    <div role="region" aria-roledescription="slideshow" aria-label="Photo slideshow" className="-mx-6 md:-mx-10">
      <div className="@container relative">
        <div
          ref={track}
          tabIndex={0}
          aria-label="Photos. Use the left and right arrow keys to move through them."
          onScroll={onScroll}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            go(active + (e.key === "ArrowRight" ? 1 : -1));
          }}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, from: active };
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.style.scrollSnapType = "none";
          }}
          onPointerMove={(e) => {
            if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative flex cursor-grab snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[calc((100cqw-var(--slide))/2)] [--slide:calc(100cqw-2.5rem)] [scrollbar-width:none] active:cursor-grabbing sm:gap-4 sm:[--slide:min(84cqw,calc(64vh*1.5))] [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${photos.length}`}
              className={`relative aspect-[3/2] w-[var(--slide)] shrink-0 snap-center snap-always overflow-hidden rounded-xl bg-panel transition-opacity duration-500 sm:rounded-2xl ${
                i === active ? "opacity-100" : "opacity-40"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                quality={90}
                draggable={false}
                loading={Math.abs(i - active) <= 1 ? "eager" : "lazy"}
                sizes="(min-width: 1280px) 1080px, (min-width: 640px) 84vw, 92vw"
                style={{ objectPosition: photo.position }}
                className="select-none object-cover"
              />
            </div>
          ))}
        </div>
        <button type="button" aria-label="Previous photo" onClick={() => go(active - 1)} className={`${arrow} left-4 md:left-6`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" aria-label="Next photo" onClick={() => go(active + 1)} className={`${arrow} right-4 md:right-6`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <p className="mt-4 text-center text-sm text-fg-muted" aria-live="polite">
        {active + 1} of {photos.length}
        {active === 0 && <span className="sm:hidden"> &middot; Swipe for more</span>}
      </p>

      <div
        ref={thumbs}
        className="relative mx-auto mt-4 flex w-fit max-w-full gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === active}
            onClick={() => go(i)}
            className={`relative h-12 w-[4.5rem] shrink-0 overflow-hidden rounded-md transition-opacity duration-300 ${
              i === active ? "opacity-100 outline outline-2 outline-offset-1 outline-fg" : "opacity-50 hover:opacity-90"
            }`}
          >
            <Image src={photo.src} alt="" fill sizes="72px" style={{ objectPosition: photo.position }} className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
