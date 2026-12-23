import { pageMetadata } from "@/lib/seo";
import { videoListSchema } from "@/lib/videos";
import { workPhotos } from "@/lib/workPhotos";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import WorkGallery from "@/components/WorkGallery";
import PhotoReel from "@/components/PhotoReel";
import LookAround from "@/components/LookAround";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

export const metadata = pageMetadata({
  title: "Drone & Aerial Video Portfolio: Utah Resorts, Brands & Landscapes | Apex Visuals",
  description:
    "Aerial drone photography, cinematic video and social media content by Apex Visuals, including resort work for Jellystone Zion and Glampers RV in Utah.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
      <JsonLd data={videoListSchema()} />
      <Reveal>
        <Eyebrow>Portfolio</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">Drone &amp; Cinematic Video Portfolio</h1>
        <p className="mt-4 max-w-xl text-fg-muted">
          A selection of aerial photography, cinematic video, and commercial projects
          from across Utah and beyond.
        </p>
        <nav aria-label="Jump to" className="mt-8 flex flex-wrap gap-3">
          {[
            ["#videos", "Videos"],
            ["#photos", "Photos"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-fg/30 px-6 text-sm font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
            >
              {label} <span aria-hidden="true">&darr;</span>
            </a>
          ))}
        </nav>
      </Reveal>

      <section id="videos" className="mt-12 scroll-mt-24">
        <h2 className="mb-6 font-serif text-2xl font-bold sm:text-3xl">Commercial, aerial and cinematic projects</h2>
        <WorkGallery />
      </section>

      <section id="photos" className="mt-20 scroll-mt-24" aria-labelledby="photos-heading">
        <Reveal>
          <h2 id="photos-heading" className="font-serif text-2xl font-bold sm:text-3xl">
            Photos
          </h2>
          <p className="mb-6 mt-3 max-w-xl text-balance text-fg-muted">
            We shoot photo projects too, from the ground and from the air, starting at $175.
          </p>
        </Reveal>
        <PhotoReel photos={workPhotos} />
      </section>

      <section className="mt-20" aria-labelledby="look-around">
        <Reveal>
          <h2 id="look-around" className="font-serif text-2xl font-bold sm:text-3xl">
            Look around from the air
          </h2>
          <p className="mb-6 mt-3 max-w-xl text-fg-muted">
            One 360&deg; picture from our drone, right beside the racing slides at sunset.
          </p>
          <LookAround
            src="/360/racing-slides.webp"
            smallSrc="/360/racing-slides-small.webp"
            still="/360/racing-slides-still.jpg"
            alt="360 degree aerial view of the Jellystone Zion water park at sunset, beside the racing water slides."
            title="Racing Water Slides at Sunset"
            location="Jellystone Zion"
            yaw={112}
            pitch={-12}
          />
        </Reveal>
      </section>

      <div className="mt-20 flex flex-wrap items-center gap-4 border-t border-border pt-10">
        <p className="text-fg-muted">Like what you see?</p>
        <Magnetic>
          <Link
            href="/services"
            className="inline-block rounded-full border border-fg/30 px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            View Services & Pricing
          </Link>
        </Magnetic>
        <Magnetic>
          <Link
            href="/book"
            className="inline-block rounded-full bg-fg px-5 py-2.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
          >
            Start a Project
          </Link>
        </Magnetic>
      </div>
    </div>
  );
}
