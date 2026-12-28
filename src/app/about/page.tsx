import Image from "next/image";
import Link from "next/link";
import { pageMetadata, personSchema } from "@/lib/seo";
import BigQuote from "@/components/BigQuote";
import FilmHero from "@/components/FilmHero";
import JsonLd from "@/components/JsonLd";
import MakeYours from "@/components/MakeYours";
import Reveal from "@/components/Reveal";
import { googleReview } from "@/lib/testimonials";

export const metadata = pageMetadata({
  title: "Russell Bowden, Drone Pilot & Videographer in Provo | Apex Visuals",
  description:
    "Meet Russell Bowden, FAA Part 107 certified drone pilot and cinematographer in Provo, Utah, founder of Apex Visuals LLC and BYU student.",
  path: "/about",
});

const bio = [
  "I grew up in Maui and started filming there, because I kept noticing things other people walked right past. I bought a drone, then a cinema camera, then another drone. Over four years, something I loved doing turned into a business.",
  "Today Apex Visuals films for resorts, campgrounds, a go-kart track and local businesses. I also study creative advertising at BYU, so I think about what makes people stop and watch, not just what looks good.",
];

const places = [
  {
    name: "Maui",
    text: "Where I grew up and started filming.",
    src: "/places/maui-valley.jpg",
    alt: "Russell standing on a boulder with arms wide in a green valley in Maui, Hawaii",
    position: "object-[66%_50%]",
  },
  {
    name: "The Tetons",
    text: "Trails that end at giant peaks.",
    src: "/places/tetons.jpg",
    alt: "Russell on a trail with an orange backpack, facing the snowy Grand Teton in Wyoming",
    position: "object-[50%_60%]",
  },
  {
    name: "Capitol Reef",
    text: "Like walking on the moon.",
    src: "/places/capitol-reef.jpg",
    alt: "Russell on a rock tip high above gray, rippled badlands near Capitol Reef, Utah",
    position: "object-[50%_100%]",
  },
  {
    name: "New Mexico",
    text: "Shiprock and big desert skies.",
    src: "/places/new-mexico.jpg",
    alt: "Russell standing in the desert in front of Shiprock, New Mexico, under a golden sky",
    position: "object-[50%_50%]",
  },
  {
    name: "Alta",
    text: "Snow, pines and still water.",
    src: "/places/alta.jpg",
    alt: "Russell on red rocks beside a mountain lake with fresh snow at Alta, Utah",
    position: "object-[50%_70%]",
  },
  {
    name: "Southern Utah",
    text: "Red rock and desert roads.",
    src: "/about-hero-arch.jpg",
    alt: "Russell standing on a small red rock arch at sunset",
    position: "object-[68%_50%]",
  },
  {
    name: "Fish Lake",
    text: "A green lake ringed by fall color.",
    src: "/places/fish-lake.jpg",
    alt: "Russell with arms wide on a rocky ridge above a green lake and yellow aspens",
    position: "object-[64%_50%]",
  },
  {
    name: "Provo",
    text: "Home now, above Utah Lake.",
    src: "/places/provo-sunset.jpg",
    alt: "Russell looking out over Provo and Utah Lake at sunset",
    position: "object-[48%_50%]",
  },
];

const credentials = [
  { label: "License", value: "FAA Part 107 Remote Pilot Certificate" },
  { label: "Based in", value: "Provo, Utah. We film within about an hour's drive, and farther for big projects. We're flexible and happy to fit whatever you're looking for." },
  { label: "Drones", value: "DJI Mavic 4 Pro and DJI Avata 360" },
  { label: "Camera", value: "Sony A7 IV" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personSchema()} />

      <FilmHero
        src="/videos/about-top.mp4"
        phoneSrc="/videos/about-top-phone.mp4"
        poster="/videos/posters/about-top.jpg"
        alt="Russell hiking a mountain trail with a camera backpack"
      >
        <h1 className="max-w-4xl text-balance font-serif text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          I go where the shot is.
        </h1>
        <p className="mt-6 max-w-xl pr-14 text-lg leading-relaxed text-fg/85">
          I&apos;m Russell, a drone pilot and videographer in Provo, Utah, and the founder of Apex Visuals.
        </p>
      </FilmHero>

      <section aria-labelledby="russell">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:px-10 md:py-36 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/about-portrait-golden-hour.jpg"
                alt="Portrait of Russell in warm golden-hour light against a clear blue sky"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                quality={90}
                className="object-cover object-[center_25%]"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 id="russell" className="text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl">
              How it started
            </h2>
            {bio.map((paragraph) => (
              <p key={paragraph} className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="places" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="places" className="max-w-3xl text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl">
              The places that taught me to see
            </h2>
          </Reveal>
          <ul
            tabIndex={0}
            aria-label="Places, scroll sideways on a phone"
            className="-mx-6 mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-3 [scroll-padding-inline:1.5rem] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4 md:px-0 md:pb-0"
          >
            {places.map((place, i) => (
              <li key={place.name} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                <Reveal delay={(i % 4) * 80}>
                  <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image
                      src={place.src}
                      alt={place.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, (min-width: 768px) 80vw, 130vw"
                      quality={90}
                      className={`object-cover transition-transform duration-700 motion-safe:group-hover:scale-105 ${place.position}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-serif text-2xl font-bold">{place.name}</h3>
                      <p className="mt-1 text-sm text-fg/85">{place.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Google review" className="border-t border-border px-6 py-24 md:py-32">
        <Reveal>
          <BigQuote {...googleReview} />
        </Reveal>
      </section>

      <section aria-labelledby="gear" className="border-t border-border bg-panel">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="gear" className="font-serif text-4xl font-bold sm:text-5xl">
              Licensed and equipped
            </h2>
            <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {credentials.map((c) => (
                <div key={c.label} className="border-t border-fg/20 pt-5">
                  <dt className="font-serif text-2xl font-bold">{c.label}</dt>
                  <dd className="mt-2 leading-relaxed text-fg-muted">{c.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-12 text-fg-muted">
              See what we offer:{" "}
              <Link href="/services/brand-films" className="tap underline hover:text-fg">brand films</Link>,{" "}
              <Link href="/services/resorts-and-campgrounds" className="tap underline hover:text-fg">resort photos and videos</Link>,{" "}
              <Link href="/services/real-estate-drone-photography" className="tap underline hover:text-fg">real estate drone photos</Link> and{" "}
              <Link href="/services/construction-progress" className="tap underline hover:text-fg">construction progress photos and videos</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <MakeYours second={{ href: "/work", text: "See Our Work" }} />
    </>
  );
}
