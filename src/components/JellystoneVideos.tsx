"use client";

import { useState } from "react";
import { VideoThumb } from "@/components/PlaceholderMedia";
import VideoLightbox from "@/components/VideoLightbox";
import Reveal from "@/components/Reveal";

type Clip = { title: string; youtubeId: string; category: string; vertical: boolean };

/* Park Highlight is 4:3 footage. Its YouTube thumbnail has black bars baked in, so the card uses a
   bar-free poster cropped from that thumbnail (public/jellystone/park-highlight-poster.jpg). */
const FEATURED: Clip = {
  title: "Park Highlight",
  youtubeId: "OIJLkrlNbNk",
  category: "Commercial",
  vertical: false,
};

const MORE: Clip[] = [
  { title: "Friday Night Party", youtubeId: "jWHG1yUGaK4", category: "Commercial", vertical: true },
  { title: "Racing Water Slides — 360 Aerial", youtubeId: "IWPkTmCEmZE", category: "Aerial", vertical: true },
  { title: "360° Tiny Planet", youtubeId: "-TgBc5kIQK8", category: "Aerial", vertical: true },
];

export default function JellystoneVideos() {
  const [open, setOpen] = useState<Clip | null>(null);

  return (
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
          onClick={() => setOpen(FEATURED)}
          className="rounded-2xl"
        />
      </Reveal>

      <Reveal>
        <div className="grid grid-cols-3 gap-3">
          {MORE.map((clip) => (
            <VideoThumb
              key={clip.youtubeId}
              title={clip.title}
              location="Jellystone Zion"
              category={clip.category}
              youtubeId={clip.youtubeId}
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
  );
}
