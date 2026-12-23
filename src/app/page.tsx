import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import FilmEnding from "@/components/FilmEnding";
import FilmHero from "@/components/FilmHero";
import SlideOver from "@/components/SlideOver";
import ServiceTiles from "@/components/ServiceTiles";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import GradeSlider from "@/components/GradeSlider";
import PictureSteps from "@/components/PictureSteps";
import WhyApexVisuals from "@/components/WhyApexVisuals";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import Magnetic from "@/components/Magnetic";
import ExampleProjects from "@/components/ExampleProjects";
import FeaturedWork from "@/components/FeaturedWork";
import FeaturedProject from "@/components/FeaturedProject";

export const metadata = pageMetadata({
  title: "Drone Photographer & Videographer in Provo, Utah | Apex Visuals",
  description:
    "Aerial photos and cinematic video for businesses, real estate and resorts in Provo and Utah County. FAA certified pilot. Photos from $175, videos from $300.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <SlideOver
        first={
          <FilmHero
            src="/videos/home-reel-2.mp4"
            phoneSrc="/videos/home-reel-2-phone.mp4"
            poster="/gallery/home-opening.jpg"
            alt="Karts racing along a guardrail in the last light of the day, filmed by Apex Visuals"
          >
            <h1 className="text-sm font-semibold text-fg/85">
              Aerial photography &amp; videography in Provo &amp; Utah County
            </h1>
            <p className="mt-4 max-w-4xl text-balance font-serif text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
              We See What Others Miss.
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/85">
              Clean, cinematic video and photos for any business, from the air and on the ground.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 pr-14">
              <Magnetic className="inline-block">
                <Link
                  href="/book"
                  className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
                >
                  Start a Project
                </Link>
              </Magnetic>
              <Link href="/work" className="tap text-sm font-semibold text-fg underline underline-offset-4 hover:text-fg/80">
                See our work
              </Link>
            </div>
          </FilmHero>
        }
        second={
          <FilmEnding
            src="/videos/home-karts.mp4"
            phoneSrc="/videos/home-karts-phone.mp4"
            poster="/gallery/home-karts.jpg"
            labelledBy="example"
            layout="min-h-[100svh] items-end"
            shade="bg-[linear-gradient(to_top,rgb(0_0_0/0.85),rgb(0_0_0/0.6)_60%,transparent_90%)] md:bg-[linear-gradient(to_top,rgb(0_0_0/0.75),transparent_60%),linear-gradient(to_right,rgb(0_0_0/0.6),transparent_60%)]"
            content="max-w-7xl pb-20 pt-40 md:px-10 md:pb-16"
          >
            <Reveal>
              <p className="text-sm font-semibold text-fg/85">Example project</p>
              <h2 id="example" className="mt-3 max-w-3xl text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl">
                West Desert Karting
              </h2>
              <p className="mt-4 max-w-md text-balance text-lg leading-relaxed text-fg/85">
                Fast, close and cinematic, from the ground and the air.
              </p>
              <Link
                href="/work/west-desert-karting"
                className="mt-7 inline-block rounded-full border border-fg/50 bg-black/30 px-8 py-3.5 text-sm font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
              >
                See the project
              </Link>
            </Reveal>
          </FilmEnding>
        }
      />

      <section aria-labelledby="what-we-film">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-24 md:px-10 md:pb-16 md:pt-36">
          <Reveal>
            <h2 id="what-we-film" className="max-w-3xl text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl">
              We make anything exciting to watch.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
              You work directly with Russell Bowden, an FAA Part 107 certified drone pilot, from the
              first idea to the finished film.
            </p>
          </Reveal>
        </div>
        <ServiceTiles />
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-4xl font-bold sm:text-5xl">Featured Work</h2>
              </div>
              <Link href="/work" className="tap text-sm font-medium text-fg-muted hover:text-fg">
                View full portfolio →
              </Link>
            </div>
          </Reveal>

          <FeaturedWork />
        </div>
      </section>

      <section id="featured-project" className="scroll-mt-16">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <FeaturedProject />
        </div>
      </section>

      <section aria-labelledby="get">
        <div className="relative flex aspect-[4/5] items-end overflow-hidden sm:aspect-video md:aspect-[2.39/1]">
          <Image
            src="/gallery/karts-wall.jpg"
            alt=""
            fill
            sizes="(min-width: 640px) 100vw, 200vw"
            quality={90}
            className="object-cover object-[66%_40%] md:object-[50%_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/75 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-8 md:px-10 md:pb-12">
            <h2 id="get" className="font-serif text-4xl font-bold sm:text-6xl">
              What You Actually Get
            </h2>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-10 md:px-10 md:pb-28 md:pt-14">
          <div>
            <WhyApexVisuals />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-panel">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 className="font-serif text-4xl font-bold sm:text-5xl">
              From Idea to Finished Film
            </h2>
          </Reveal>

          <div className="mt-12">
            <PictureSteps />
          </div>
        </div>
      </section>

      <section aria-labelledby="edit">
        <div className="mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-10 md:pb-10 md:pt-28">
          <Reveal>
            <h2 id="edit" className="font-serif text-4xl font-bold sm:text-6xl">
              See What the Edit Does
            </h2>
            <p className="mt-4 text-lg text-fg-muted">Same photo. Drag across it.</p>
          </Reveal>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
          <GradeSlider
            before="/steps/edit-before.jpg"
            after="/steps/edit-after.jpg"
            alt="Mountain lake below a rocky ridge in low golden light, graded by Apex Visuals"
          />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 className="font-serif text-4xl font-bold sm:text-5xl">What It Costs</h2>
          </Reveal>
          <div className="mt-10">
            <ExampleProjects />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-panel">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <Reveal>
            <StatsBar />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <Eyebrow>What Clients Say</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              Trusted by Utah Businesses
            </h2>
          </Reveal>

          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </section>

      <FilmEnding
        src="/videos/home-ending.mp4"
        phoneSrc="/videos/home-ending-phone.mp4"
        poster="/gallery/home-ending.jpg"
        labelledBy="start"
        shade="bg-gradient-to-b from-black/60 via-black/45 to-black/25"
      >
        <Reveal>
          <h2 id="start" className="text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl">
            What should we film for you?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-fg/85">
            Serving businesses across Provo and Utah County, with a clear quote before anything is
            scheduled.
          </p>
          <Magnetic className="mt-9 inline-block">
            <Link
              href="/book"
              className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
            >
              Start a Project
            </Link>
          </Magnetic>
        </Reveal>
      </FilmEnding>
    </>
  );
}
