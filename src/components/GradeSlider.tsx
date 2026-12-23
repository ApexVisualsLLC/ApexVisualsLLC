"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const START = 50;

/* Drag (or use the arrow keys) to wipe between the untouched camera frame and the graded one.
   Both images must be the same frame at the same size. */
export default function GradeSlider({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const dragging = useRef(false);
  const [position, setPosition] = useState(START);

  /* One slow sweep the first time it scrolls into view, so people see that it moves. */
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const startTime = performance.now();
        const tick = (now: number) => {
          if (touched.current) return;
          const progress = Math.min((now - startTime) / 2600, 1);
          setPosition(START + Math.sin(progress * Math.PI * 2) * 28 * (1 - progress * 0.3));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else setPosition(START);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const moveTo = (clientX: number) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    touched.current = true;
    setPosition(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  };

  const stop = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={ref}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
      onPointerUp={stop}
      onPointerCancel={stop}
      /* pan-y keeps normal page scrolling when a thumb swipes up or down over the photo. */
      className="relative aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl sm:aspect-video md:aspect-[2.2/1]"
    >
      <Image
        src={after}
        alt={alt}
        fill
        sizes="(min-width: 1280px) 1200px, (min-width: 640px) 100vw, 140vw"
        quality={90}
        draggable={false}
        className="object-cover object-[62%_60%]"
      />
      <Image
        src={before}
        alt=""
        fill
        sizes="(min-width: 1280px) 1200px, (min-width: 640px) 100vw, 140vw"
        quality={90}
        draggable={false}
        className="object-cover object-[62%_60%]"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />

      {/* Each label is cut off by the divider along with its side of the photo. */}
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <span className="absolute bottom-4 left-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold sm:bottom-6 sm:left-6 sm:px-4 sm:py-2 sm:text-sm">
          From the camera
        </span>
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <span className="absolute bottom-4 right-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold sm:bottom-6 sm:right-6 sm:px-4 sm:py-2 sm:text-sm">
          Finished
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(e) => {
          touched.current = true;
          setPosition(Number(e.target.value));
        }}
        aria-label="Compare the camera file with the finished photo"
        className="peer pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-white/60"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-bg shadow-[0_6px_30px_rgba(0,0,0,0.5)]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  );
}
