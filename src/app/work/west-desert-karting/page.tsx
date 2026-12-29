import type { Metadata } from "next";
import Link from "next/link";
import FilmEnding from "@/components/FilmEnding";
import FilmPair from "@/components/FilmPair";
import FilmHero from "@/components/FilmHero";
import JsonLd from "@/components/JsonLd";
import Magnetic from "@/components/Magnetic";
import PhotoReel from "@/components/PhotoReel";
import Reveal from "@/components/Reveal";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const path = "/work/west-desert-karting";

export const metadata: Metadata = pageMetadata({
  title: "Cinematic Business Videos in Utah | Apex Visuals",
  description:
    "Clean, cinematic video for any business in Utah: brand films, promos, social media videos, events and drone shots. See an example filmed with West Desert Karting.",
  path,
});

const films = [
  {
    title: "West Desert Karting",
    location: "Utah",
    category: "Commercial",
    photoSrc: "/work-posters/west-desert.jpg",
    previewSrc: "/videos/work/west-desert.mp4",
    filmSrc: "/videos/films/west-desert.mp4",
  },
  {
    title: "Golden Hour Karts",
    location: "West Desert Karting",
    category: "Cinematic",
    photoSrc: "/work-posters/golden-hour-karts.jpg",
    previewSrc: "/videos/work/golden-hour-karts.mp4",
    filmSrc: "/videos/films/golden-hour-karts.mp4",
  },
];

/* Photos and frames from the films, strongest first. */
const photos = [
  { src: "/gallery/work/karts-corner.jpg", alt: "Go-karts racing through a corner beside a barrier wall, mountains behind" },
  { src: "/west-desert/corner.jpg", alt: "Pack of karts taking a corner at sunset" },
  { src: "/gallery/work/race-car-black.jpg", alt: "Black race car parked in the sun beside the track" },
  { src: "/west-desert/driver.jpg", alt: "Driver in a white helmet leading another kart down the track", position: "30% 50%" },
  { src: "/west-desert/tilt.jpg", alt: "Tilted aerial view of karts racing past a red and white curb" },
  { src: "/gallery/work/track-building.jpg", alt: "Race control building with the track and mountains behind it, seen from a drone" },
];

const abilities = [
  { title: "Brand films", body: "Show people what it feels like to be your customer.", href: "/services/brand-films" },
  { title: "Promos and ads", body: "Short, fast cuts that make people stop and book.", href: "/services/brand-films" },
  { title: "Social media videos", body: "Vertical clips, edited and ready to post.", href: "/services/social-media-content" },
  { title: "Events", body: "The energy of the day, cut into something worth sharing.", href: "/contact" },
  { title: "Drone shots", body: "The angle nobody else has of your place.", href: "/services" },
];

export default function WestDesertKartingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: "West Desert Karting", path },
        ])}
      />

      <FilmHero
        src="/videos/west-desert-reel.mp4"
        poster="/west-desert/rail.jpg"
        alt="Karts racing along a guardrail in the last light of the day, filmed by Apex Visuals"
      >
        <p className="text-sm font-semibold text-fg/85">Example project: West Desert Karting</p>
        <h1 className="mt-4 max-w-4xl text-balance font-serif text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          We make anything exciting to watch.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/85">
          Clean, cinematic video for any business, from a race track to a front desk.
        </p>
        <Magnetic className="mt-8 inline-block">
          <Link
            href="/book"
            className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
          >
            Start a Project
          </Link>
        </Magnetic>
      </FilmHero>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <FilmPair heading="Watch the Films" films={films} />
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-10" aria-labelledby="photos">
        <Reveal>
          <h2 id="photos" className="mb-8 font-serif text-4xl font-bold sm:text-5xl">
            See the Photos
          </h2>
        </Reveal>
        <PhotoReel photos={photos} />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36" aria-labelledby="for-you">
        <Reveal>
          <h2 id="for-you" className="max-w-3xl text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl">
            What could we film for you?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
            Here it was go-karts. Your business can look just as exciting.
          </p>
        </Reveal>
        <ul className="mt-14 border-t border-border">
          {abilities.map((item) => (
            <li key={item.title} className="border-b border-border">
              <Link
                href={item.href}
                className="group grid gap-2 py-7 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-10"
              >
                <span className="font-serif text-3xl font-bold transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                  {item.title}
                </span>
                <span className="leading-relaxed text-fg-muted">{item.body}</span>
                <span aria-hidden="true" className="hidden text-xl text-fg-muted group-hover:text-fg md:block">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FilmEnding
        src="/videos/karts-ending.mp4"
        phoneSrc="/videos/karts-ending-phone.mp4"
        poster="/videos/posters/karts-ending.jpg"
        labelledBy="start"
        layout="min-h-[92svh] items-stretch"
        shade="bg-[linear-gradient(to_bottom,var(--color-bg),rgb(0_0_0/0.4)_22%,rgb(0_0_0/0.08)_45%,rgb(0_0_0/0.3)_65%,rgb(0_0_0/0.7))]"
        content="flex max-w-6xl flex-col justify-between pb-16 pt-20 text-center md:pb-14 md:pt-24"
      >
        {/* The words sit in the sky and on the road, so the karts stay clear between them. */}
        <Reveal>
          <h2 id="start" className="text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl">
            Let&apos;s make yours look this good.
          </h2>
        </Reveal>
        <Reveal>
          <p className="mx-auto max-w-lg text-balance text-lg text-fg">
            Tell us what you have in mind and get a clear quote before anything is scheduled.
          </p>
          <Magnetic className="mt-6 inline-block">
            <Link
              href="/book"
              className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
            >
              Start a Project
            </Link>
          </Magnetic>
          <p className="mt-5">
            <Link href="/work" className="text-sm font-medium text-fg/80 underline underline-offset-4 hover:text-fg">
              See more of our work
            </Link>
          </p>
        </Reveal>
      </FilmEnding>
    </>
  );
}
