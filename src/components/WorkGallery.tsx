"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { VideoThumb } from "@/components/PlaceholderMedia";
import VideoLightbox from "@/components/VideoLightbox";
import Reveal from "@/components/Reveal";

type Category = "Commercial" | "Aerial" | "Cinematic";
const tabs: ("All" | Category)[] = ["All", "Commercial", "Aerial", "Cinematic"];

type WorkItem = {
  title: string;
  location: string;
  /* First category is the badge label shown on the card. Additional categories just add
     the card to that tab too — e.g. a Commercial video that's also drone footage can list
     ["Commercial", "Aerial"] to appear under both without leaving Commercial. */
  categories: Category[];
  /* Client work only: one line on what the video was made for. Russell checks these. */
  purpose?: string;
  photoSrc?: string;
  previewSrc?: string;
  youtubeId?: string;
  /* Finished film hosted on the site (public/videos/films/), for films that aren't on YouTube. */
  filmSrc?: string;
  vertical?: boolean;
  /* 4:3 footage whose YouTube thumbnail has black side bars baked in — see VideoThumb. */
  pillarboxed?: boolean;
  /* Optional project page this video belongs to; adds a crawlable link under the card. */
  projectHref?: string;
};

const JELLYSTONE_PROJECT = "/work/jellystone-zion";

/* Order fills three even columns (two wide films and one tall film each) between the full-width
   first and last cards, so keep that balance when adding films.
   previewSrc: a few silent seconds cut from the finished film, original color, no close-ups of
   children. Items without one show their still. */
const items: WorkItem[] = [
  {
    title: "Resort Highlight Video",
    location: "Jellystone Zion",
    purpose: "Shows families all there is to do",
    categories: ["Commercial"],
    youtubeId: "OIJLkrlNbNk",
    previewSrc: "/videos/work/resort-highlight.mp4",
    projectHref: JELLYSTONE_PROJECT,
    pillarboxed: true,
  },
  {
    title: "West Desert Karting",
    location: "Utah",
    purpose: "Orientation video for new drivers",
    categories: ["Commercial", "Aerial"],
    photoSrc: "/work-posters/west-desert.jpg",
    previewSrc: "/videos/work/west-desert.mp4",
    filmSrc: "/videos/films/west-desert.mp4",
  },
  {
    title: "Desert Run",
    location: "Southern Utah",
    categories: ["Aerial"],
    youtubeId: "zgsXgRL6i6w",
    previewSrc: "/videos/work/desert-run.mp4",
  },
  {
    title: "Racing Water Slides — 360 Aerial",
    location: "Jellystone Zion",
    purpose: "Social clip that puts you right beside the slides",
    categories: ["Commercial", "Aerial"],
    youtubeId: "IWPkTmCEmZE",
    previewSrc: "/videos/work/slides-360.mp4",
    vertical: true,
  },
  {
    title: "Peace",
    location: "Utah",
    categories: ["Cinematic"],
    youtubeId: "zar_fTE1TUs",
    previewSrc: "/videos/work/peace.mp4",
  },
  {
    title: "Friday Night Party",
    location: "Jellystone Zion",
    purpose: "Social clip that shows off the Friday night fun",
    categories: ["Commercial"],
    youtubeId: "jWHG1yUGaK4",
    previewSrc: "/videos/work/friday-night.mp4",
    vertical: true,
  },
  {
    title: "Mountain Hike",
    location: "Utah",
    categories: ["Cinematic"],
    photoSrc: "/work-posters/mountain-hike.jpg",
    previewSrc: "/videos/work/mountain-hike.mp4",
    filmSrc: "/videos/films/mountain-hike.mp4",
  },
  {
    title: "Nothing With You",
    location: "Utah",
    categories: ["Cinematic", "Aerial"],
    youtubeId: "xKVCmB_V0qY",
    previewSrc: "/videos/work/nothing-with-you.mp4",
  },
  {
    title: "Maui Landscape",
    location: "Maui, Hawaii",
    categories: ["Cinematic"],
    youtubeId: "qeaulLbKas4",
  },
  {
    title: "360° Tiny Planet",
    location: "Jellystone Zion",
    purpose: "Social clip made to stop the scroll",
    categories: ["Commercial", "Aerial"],
    youtubeId: "-TgBc5kIQK8",
    previewSrc: "/videos/work/tiny-planet.mp4",
    vertical: true,
  },
  {
    title: "Golden Hour Karts",
    location: "West Desert Karting",
    purpose: "Instagram edit that shows the thrill of the track",
    categories: ["Commercial", "Cinematic"],
    photoSrc: "/work-posters/golden-hour-karts.jpg",
    previewSrc: "/videos/work/golden-hour-karts.mp4",
    filmSrc: "/videos/films/golden-hour-karts.mp4",
  },
];

const REDUCED = "(prefers-reduced-motion: reduce)";
function watchReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function WorkGallery() {
  /* Previews start on their own unless the visitor prefers reduced motion; the button wins. */
  const reduced = useSyncExternalStore(
    watchReducedMotion,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reduced;
  const [active, setActive] = useState<(typeof tabs)[number]>("All");
  const [openVideo, setOpenVideo] = useState<WorkItem | null>(null);
  const visible =
    active === "All" ? items : items.filter((item) => item.categories.includes(active));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div
        role="tablist"
        aria-label="Filter portfolio by category"
        className="flex flex-wrap gap-2"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={active === tab}
            onClick={() => setActive(tab)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
              active === tab
                ? "border-fg bg-fg text-bg"
                : "border-border text-fg-muted hover:border-fg/40 hover:text-fg"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setChoice(!paused)}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
        </svg>
        {paused ? "Play previews" : "Pause previews"}
      </button>
      </div>

      <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {visible.map((item, i) => {
          const wide = i === 0 || (active === "All" && i === visible.length - 1);
          return (
          <Reveal
            key={item.title}
            delay={Math.min(i, 5) * 80}
            className={`mb-6 break-inside-avoid ${wide ? "[column-span:all]" : ""}`}
          >
            <VideoThumb
              title={item.title}
              location={item.location}
              purpose={item.purpose}
              category={item.categories[0]}
              photoSrc={item.photoSrc}
              previewSrc={item.previewSrc}
              previewPaused={paused || !!openVideo}
              youtubeId={item.youtubeId}
              vertical={item.vertical}
              pillarboxed={item.pillarboxed}
              onClick={item.youtubeId || item.filmSrc ? () => setOpenVideo(item) : undefined}
              featured={wide}
              className="rounded-2xl"
            />
            {item.projectHref && (
              <Link
                href={item.projectHref}
                className="tap mt-3 inline-block text-sm font-medium text-fg-muted transition-colors hover:text-fg"
              >
                See more from this project <span aria-hidden="true">&rarr;</span>
              </Link>
            )}
          </Reveal>
          );
        })}
      </div>

      {openVideo && (
        <VideoLightbox
          youtubeId={openVideo.youtubeId}
          filmSrc={openVideo.filmSrc}
          title={openVideo.title}
          vertical={openVideo.vertical}
          onClose={() => setOpenVideo(null)}
        />
      )}
    </div>
  );
}
