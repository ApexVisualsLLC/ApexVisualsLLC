"use client";

import { useState } from "react";
import { VideoThumb } from "@/components/PlaceholderMedia";
import VideoLightbox from "@/components/VideoLightbox";
import PreviewToggle from "@/components/PreviewToggle";
import Reveal from "@/components/Reveal";
import { usePreviewPause } from "@/lib/usePreviewPause";

type Clip = { previewSrc: string; title: string; youtubeId: string; category: string; vertical: boolean };

/* Park Highlight is 4:3 footage. Its YouTube thumbnail has black bars baked in, so the card uses a
   bar-free poster cropped from that thumbnail (public/jellystone/park-highlight-poster.jpg). */
const FEATURED: Clip = {
  title: "Park Highlight",
  youtubeId: "OIJLkrlNbNk",
  previewSrc: "/videos/work/resort-highlight.mp4",
  category: "Commercial",
  vertical: false,
};

const MORE: Clip[] = [
  { title: "Friday Night Party", youtubeId: "jWHG1yUGaK4", previewSrc: "/videos/work/friday-night.mp4", category: "Commercial", vertical: true },
  { title: "Racing Water Slides — 360 Aerial", youtubeId: "IWPkTmCEmZE", previewSrc: "/videos/work/slides-360.mp4", category: "Aerial", vertical: true },
  { title: "360° Tiny Planet", youtubeId: "-TgBc5kIQK8", previewSrc: "/videos/work/tiny-planet.mp4", category: "Aerial", vertical: true },
];

/* With a heading, the cards also play short silent previews and get a pause button. */
export default function JellystoneVideos({ heading }: { heading?: string }) {
  const [paused, toggle] = usePreviewPause();
  const [open, setOpen] = useState<Clip | null>(null);

  return (
    <>
    {heading && (
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 className="font-serif text-4xl font-bold sm:text-5xl">{heading}</h2>
        <PreviewToggle paused={paused} onClick={toggle} />
      </div>
    )}
    <div className="grid gap-4 lg:grid-cols-2 lg:items-center">
      <Reveal>
        <VideoThumb
          title={FEATURED.title}
          location="Jellystone Zion"
          category={FEATURED.category}
          featured
          photoSrc="/jellystone/park-highlight-poster.jpg"
          aspectClassName="aspect-[4/3]"
          youtubeId={FEATURED.youtubeId}
          previewSrc={heading ? FEATURED.previewSrc : undefined}
          previewPaused={paused || !!open}
          onClick={() => setOpen(FEATURED)}
          className="rounded-2xl"
        />
      </Reveal>

      <Reveal>
        {/* On a phone the three sit in a row to swipe, so their titles have room. */}
        <div
          className={
            heading
              ? "-mx-6 flex snap-x gap-3 overflow-x-auto px-6 pb-2 [scroll-padding-inline:1.5rem] *:w-[46%] *:shrink-0 *:snap-start sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 sm:*:w-full"
              : "grid grid-cols-3 gap-3"
          }
        >
          {MORE.map((clip) => (
            <VideoThumb
              key={clip.youtubeId}
              title={clip.title}
              location="Jellystone Zion"
              category={clip.category}
              youtubeId={clip.youtubeId}
              previewSrc={heading ? clip.previewSrc : undefined}
              previewPaused={paused || !!open}
              vertical={clip.vertical}
              onClick={() => setOpen(clip)}
              className="rounded-2xl"
            />
          ))}
        </div>
      </Reveal>

      {open && (
        <VideoLightbox
          youtubeId={open.youtubeId}
          title={`Jellystone Zion — ${open.title}`}
          vertical={open.vertical}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
    </>
  );
}
