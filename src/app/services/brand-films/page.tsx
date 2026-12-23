import Link from "next/link";
import FaqList from "@/components/FaqList";
import FilmHero from "@/components/FilmHero";
import FilmPair from "@/components/FilmPair";
import JsonLd from "@/components/JsonLd";
import Magnetic from "@/components/Magnetic";
import MakeYours from "@/components/MakeYours";
import Reveal from "@/components/Reveal";
import { getService } from "@/lib/services";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { testimonials } from "@/lib/testimonials";

/* The page for anyone around Provo looking for a videographer, not only a drone pilot. Prices,
   steps and questions come from src/lib/services.ts, like every other service page. */
const service = getService("brand-films")!;
const path = `/services/${service.slug}`;

export const metadata = pageMetadata({
  title: service.title,
  description: service.description,
  path,
});

const films = [
  {
    title: "Resort Highlight Video",
    location: "Jellystone Zion",
    category: "Commercial",
    youtubeId: "OIJLkrlNbNk",
    previewSrc: "/videos/work/resort-highlight.mp4",
    pillarboxed: true,
  },
  {
    title: "Golden Hour Karts",
    location: "West Desert Karting",
    category: "Commercial",
    photoSrc: "/work-posters/golden-hour-karts.jpg",
    previewSrc: "/videos/work/golden-hour-karts.mp4",
    filmSrc: "/videos/films/golden-hour-karts.mp4",
  },
];

/* Prices here must match src/lib/services.ts. */
const kinds = [
  { title: "Brand films", body: "Show people what it feels like to be your customer.", price: "Starting at $400", href: "#prices" },
  { title: "Social media videos", body: "Vertical clips, edited and ready to post.", price: "Starting at $300", href: "/services/social-media-content" },
  { title: "Resorts and campgrounds", body: "Make guests picture their stay before they book it.", price: "Starting at $400", href: "/services/resorts-and-campgrounds" },
  { title: "Real estate", body: "Aerial photos and a short video from one visit.", price: "Starting at $300", href: "/services/real-estate-drone-photography" },
  { title: "Events", body: "The energy of the day, cut into something worth sharing.", price: "Get a quote", href: "/contact" },
];

const quote = testimonials.find((t) => t.name === "West Desert Karting")!;

export default function VideographerPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.name,
            description: service.description,
            path,
            serviceType: service.serviceType,
            offers: service.packages.map((p) => ({
              name: p.name,
              price: p.priceValue,
              description: p.items.join("; "),
            })),
          }),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path },
          ]),
        ]}
      />

      <FilmHero
        src="/videos/videographer-top.mp4"
        phoneSrc="/videos/videographer-top-phone.mp4"
        poster="/videos/posters/videographer-top.jpg"
        alt="Two go-karts racing toward the camera in golden light, filmed by Apex Visuals"
        height="min-h-[92svh]"
      >
        <h1 className="max-w-4xl text-balance font-serif text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
          {service.h1}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/85">{service.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 pr-14">
          <Magnetic className="inline-block">
            <Link
              href="/book"
              className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
            >
              Start a Project
            </Link>
          </Magnetic>
          <span className="text-sm font-semibold text-fg/85">Videos starting at $300</span>
        </div>
      </FilmHero>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <FilmPair heading="Watch the Films" films={films} />
        <Link href="/work" className="tap mt-8 inline-block text-sm font-medium text-fg-muted hover:text-fg">
          See all our work <span aria-hidden="true">&rarr;</span>
        </Link>
      </section>

      <section className="border-t border-border bg-panel" aria-labelledby="kinds">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="kinds" className="max-w-3xl text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl">
              What can we film for you?
            </h2>
          </Reveal>
          <ul className="mt-12 border-t border-border">
            {kinds.map((kind) => (
              <li key={kind.title} className="border-b border-border">
                <Link
                  href={kind.href}
                  className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[1fr_1fr_9rem] md:items-center"
                >
                  <span className="font-serif text-3xl font-bold transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transform-none">
                    {kind.title}
                  </span>
                  <span className="leading-relaxed text-fg-muted">{kind.body}</span>
                  <span className="text-sm font-semibold md:text-right">{kind.price}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Reveal>
        <figure className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
          <blockquote className="text-balance font-serif text-2xl leading-snug sm:text-4xl sm:leading-snug">
            &ldquo;{quote.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 font-medium">{quote.name}</figcaption>
        </figure>
      </Reveal>

      <section id="prices" className="scroll-mt-16 border-t border-border" aria-labelledby="prices-heading">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="prices-heading" className="font-serif text-4xl font-bold sm:text-5xl">
              What a brand film costs
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
              You get a quote made for your project before anything is scheduled.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {service.packages.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 100}>
                <div className="flex h-full flex-col rounded-2xl border border-border p-8">
                  <h3 className="font-serif text-xl font-bold">{pkg.name}</h3>
                  <p className="mt-2 text-lg font-semibold">{pkg.price}</p>
                  <ul className="mt-4 space-y-2 text-sm text-fg-muted">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed">
                        <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-fg-faint" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-panel" aria-labelledby="how">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="how" className="font-serif text-4xl font-bold sm:text-5xl">
              One person, start to finish
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
              <Link href="/about" className="tap underline hover:text-fg">
                Russell Bowden
              </Link>
              , based in Provo, plans, films and edits every project for businesses{" "}
              <Link href="/areas/utah-county" className="tap underline hover:text-fg">
                across Utah County
              </Link>
              .
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {service.process.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 80} className="border-t border-fg/20 pt-5">
                  <h3 className="font-serif text-2xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-fg-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border" aria-labelledby="questions">
        <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="questions" className="font-serif text-4xl font-bold sm:text-5xl">
              Common questions
            </h2>
            <div className="mt-10">
              <FaqList items={service.faqs} />
            </div>
          </Reveal>
        </div>
      </section>

      <MakeYours second={{ href: "/work", text: "See Our Work" }} />
    </>
  );
}
