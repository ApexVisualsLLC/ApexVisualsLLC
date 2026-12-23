"use client";

import { useState } from "react";
import { VideoThumb } from "@/components/PlaceholderMedia";
import PreviewToggle from "@/components/PreviewToggle";
import Reveal from "@/components/Reveal";
import VideoLightbox from "@/components/VideoLightbox";
import { usePreviewPause } from "@/lib/usePreviewPause";

type Film = { title: string; location: string; category: string; photoSrc?: string; previewSrc: string; filmSrc?: string; youtubeId?: string; pillarboxed?: boolean };

/* Two finished films side by side. Each moves on its own and opens in full with sound. */
export default function FilmPair({ heading, films }: { heading: string; films: Film[] }) {
  const [paused, toggle] = usePreviewPause();
  const [open, setOpen] = useState<Film | null>(null);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 className="font-serif text-4xl font-bold sm:text-5xl">{heading}</h2>
        <PreviewToggle paused={paused} onClick={toggle} />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {films.map((film, i) => (
          <Reveal key={film.title} delay={i * 80}>
            <VideoThumb
              title={film.title}
              location={film.location}
              category={film.category}
              photoSrc={film.photoSrc}
              previewSrc={film.previewSrc}
              youtubeId={film.youtubeId}
              pillarboxed={film.pillarboxed}
              previewPaused={paused || !!open}
              onClick={() => setOpen(film)}
              className="rounded-2xl"
            />
          </Reveal>
        ))}
      </div>
      {open && <VideoLightbox filmSrc={open.filmSrc} youtubeId={open.youtubeId} title={open.title} onClose={() => setOpen(null)} />}
    </>
  );
}
