"use client";

import Link from "next/link";
import { useState } from "react";
import Magnetic from "@/components/Magnetic";
import { VideoThumb } from "@/components/PlaceholderMedia";
import PreviewToggle from "@/components/PreviewToggle";
import Reveal from "@/components/Reveal";
import VideoLightbox from "@/components/VideoLightbox";
import { usePreviewPause } from "@/lib/usePreviewPause";

type Video = { title: string; location: string; category: string; previewSrc: string; youtubeId?: string; filmSrc?: string; photoSrc?: string; vertical?: boolean };

/* Finished client videos, original color. The middle one sits higher on a computer. */
const vertical: Video[] = [
  { title: "Friday Night Party", location: "Jellystone Zion", category: "Commercial", youtubeId: "jWHG1yUGaK4", previewSrc: "/videos/work/friday-night.mp4", vertical: true },
  { title: "360° Tiny Planet", location: "Jellystone Zion", category: "Aerial", youtubeId: "-TgBc5kIQK8", previewSrc: "/videos/work/tiny-planet.mp4", vertical: true },
  { title: "Racing Water Slides", location: "Jellystone Zion", category: "Aerial", youtubeId: "IWPkTmCEmZE", previewSrc: "/videos/work/slides-360.mp4", vertical: true },
];

const karts: Video = {
  title: "Golden Hour Karts",
  location: "West Desert Karting",
  category: "Commercial",
  photoSrc: "/work-posters/golden-hour-karts.jpg",
  previewSrc: "/videos/work/golden-hour-karts.mp4",
  filmSrc: "/videos/films/golden-hour-karts.mp4",
};

/* Opening of the social media page: the words beside three videos playing like phone screens. */
export default function SocialVideos({ heading, intro, price }: { heading: string; intro: string; price: string }) {
  const [paused, toggle] = usePreviewPause();
  const [open, setOpen] = useState<Video | null>(null);

  return (
    <>
      <section className="relative -mt-20 overflow-hidden bg-[radial-gradient(ellipse_70%_80%_at_75%_45%,rgb(38_92_98/0.45),transparent)] pt-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-14 md:px-10 lg:min-h-[calc(92svh-5rem)] lg:grid-cols-[1fr_1.55fr] lg:items-center lg:gap-14 lg:py-12">
          <div>
            <h1 className="text-balance font-serif text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl">{heading}</h1>
            <p className="mt-6 max-w-xl leading-relaxed text-fg/85 sm:text-lg">{intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Magnetic className="inline-block">
                <Link
                  href="/book"
                  className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
                >
                  Start a Project
                </Link>
              </Magnetic>
              <span className="text-sm font-semibold text-fg/85">{price}</span>
            </div>
          </div>
          <div>
            <div className="-mx-6 flex snap-x gap-3 overflow-x-auto px-6 pb-2 [scroll-padding-inline:1.5rem] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:pt-10">
              {vertical.map((video, i) => (
                <div key={video.title} className={`w-[58%] shrink-0 snap-start sm:w-full ${i === 1 ? "lg:-translate-y-10" : ""}`}>
                  <VideoThumb
                    {...video}
                    previewPaused={paused || !!open}
                    onClick={() => setOpen(video)}
                    className="rounded-3xl ring-1 ring-fg/20"
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 lg:flex lg:justify-end">
              <PreviewToggle paused={paused} onClick={toggle} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border" aria-labelledby="social-more">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <VideoThumb {...karts} featured previewPaused={paused || !!open} onClick={() => setOpen(karts)} className="rounded-2xl" />
          </Reveal>
          <Reveal delay={80}>
            <h2 id="social-more" className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
              150+ short videos made for clients
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-fg-muted">
              From water slides to go-kart laps at golden hour, all cut to make people stop and watch.
            </p>
            <Link href="/work" className="tap mt-6 inline-block text-sm font-medium text-fg-muted hover:text-fg">
              See all our work <span aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {open && (
        <VideoLightbox filmSrc={open.filmSrc} youtubeId={open.youtubeId} title={open.title} vertical={open.vertical} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
