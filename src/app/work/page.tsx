import { pageMetadata } from "@/lib/seo";
import { featuredTestimonial } from "@/lib/testimonials";
import { videoListSchema } from "@/lib/videos";
import { workPhotos } from "@/lib/workPhotos";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import WorkGallery from "@/components/WorkGallery";
import PhotoReel from "@/components/PhotoReel";
import LookAround from "@/components/LookAround";
import FilmEnding from "@/components/FilmEnding";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

export const metadata = pageMetadata({
  title: "Drone Video & Photo Portfolio in Provo, Utah | Apex Visuals",
  description:
    "Watch films and social clips and see aerial photos by Apex Visuals, a Provo, Utah drone videographer. Work for Jellystone Zion, West Desert Karting and more.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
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
            src="/360/racing-slides-8k.webp"
            smallSrc="/360/racing-slides-phone.webp"
            still="/360/racing-slides-view.jpg"
            alt="360 degree aerial view of the Jellystone Zion water park at sunset, beside the racing water slides."
            title="Racing Water Slides at Sunset"
            location="Jellystone Zion"
            yaw={112}
            pitch={-12}
          />
        </Reveal>
      </section>

      <Reveal>
        <figure className="mx-auto mt-24 max-w-4xl text-center md:mt-32">
          <blockquote className="text-balance font-serif text-2xl leading-snug sm:text-4xl sm:leading-snug">
            &ldquo;{featuredTestimonial.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <span className="block font-medium">{featuredTestimonial.name}</span>
            <span className="text-sm text-fg-muted">{featuredTestimonial.role}</span>
          </figcaption>
        </figure>
      </Reveal>
    </div>

    <FilmEnding src="/videos/work-ending.mp4" phoneSrc="/videos/work-ending-phone.mp4" poster="/gallery/work-ending.jpg">
      <Reveal>
        <h2 id="ending" className="text-balance font-serif text-5xl font-bold leading-[1.05] sm:text-7xl">
          Now let&apos;s make yours.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-fg/85">
          You&apos;ve seen what we can do. Tell us what you have in mind, and we&apos;ll send a quote
          made for it.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Magnetic>
            <Link
              href="/book"
              className="inline-block rounded-full bg-fg px-10 py-4 text-base font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
            >
              Start a Project
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href="/services"
              className="inline-block rounded-full border border-fg/50 bg-black/30 px-10 py-4 text-base font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
            >
              View Services &amp; Pricing
            </Link>
          </Magnetic>
        </div>
        <p className="mt-7 text-sm text-fg/75">Photos starting at $175. Videos starting at $300.</p>
      </Reveal>
    </FilmEnding>
    </>
  );
}
