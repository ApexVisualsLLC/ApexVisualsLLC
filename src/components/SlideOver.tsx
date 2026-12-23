"use client";

import { useEffect, useRef } from "react";

/* Joins two full-screen films. The first stays in place and darkens while the second slides up over
   it as a rounded frame that opens to the full width, so there is never a strip between them.
   Anyone who prefers reduced motion gets the two films one after the other. The second film must
   be at least as tall as the screen, so it covers the first completely. */
export default function SlideOver({ first, second }: { first: React.ReactNode; second: React.ReactNode }) {
  const pinned = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const dark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    function draw() {
      frame = 0;
      const top = cover.current!.getBoundingClientRect().top;
      const screen = window.innerHeight;
      /* On short screens the first film is taller than the window: pin its bottom, not its top. */
      pinned.current!.style.top = `${Math.min(0, screen - pinned.current!.offsetHeight)}px`;
      const progress = Math.min(1, Math.max(0, 1 - top / screen));
      /* Fully open a little before it reaches the top. */
      const closed = Math.max(0, 1 - progress / 0.9) ** 1.4;
      dark.current!.style.opacity = String(progress * 0.75);
      cover.current!.style.clipPath = closed
        ? `inset(0 ${(closed * 11).toFixed(2)}% round ${(closed * 40).toFixed(1)}px)`
        : "none";
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div className="relative">
      <div ref={pinned} className="sticky top-0 motion-reduce:static">
        {first}
        <div ref={dark} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />
      </div>
      <div ref={cover} className="relative z-30">
        {second}
      </div>
    </div>
  );
}
