import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import VideoWall from "@/components/VideoWall";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/services";
import { generalFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Drone Photography Pricing in Utah County, From $175 | Apex Visuals",
  description:
    "Drone photography from $175, photo + video bundles for $300, cinematic video from $400 and social media video by quote. Serving Provo and Utah County.",
  path: "/services",
});

type Package = {
  name: string;
  /* A price such as "$175"; left out when the job is quoted. */
  price?: string;
  from?: boolean;
  text: string;
  /* Everything the package includes, behind a "What's included" toggle. */
  details?: string[];
};

/* Prices here must match src/lib/services.ts. */
const aerial: Package[] = [
  {
    name: "Photos",
    price: "$175",
    from: true,
    text: "Up to 15 edited aerial photos, within 5 business days.",
  },
  {
    name: "Photos and video",
    price: "$300",
    text: "The photos plus a 30-second aerial video, from one visit.",
    details: [
      "Up to 15 edited aerial photos",
      "One edited 30-second aerial highlight video",
      "One location, one visit, up to one hour on-site",
      "One format: horizontal or vertical, your choice",
      "Delivery within 7 business days",
      "One round of minor video revisions",
      "Ground footage, interviews, extra locations and extra formats are quoted separately",
    ],
  },
  { name: "Something bigger", text: "Full properties, events and large commercial projects." },
];

const cinematic: Package[] = [
  {
    name: "Essential",
    price: "$400",
    from: true,
    text: "Up to 2 hours of drone and ground filming. A 60-90 second video with music, within 7 business days.",
  },
  {
    name: "Premium",
    price: "$650",
    from: true,
    text: "Up to 4 hours of drone and ground filming. A 2-3 minute video, colored and set to music, within 7 business days.",
  },
  { name: "Something bigger", text: "Brand films, events and commercial productions." },
];

const social: Package[] = [
  {
    name: "Social video shoot",
    text: "One shoot, edited into vertical videos ready to post. We agree on how many before you book.",
  },
  { name: "Add it to another shoot", text: "Vertical clips from an aerial or video shoot you already have planned." },
];

const chapters = [
  { href: "#aerial", label: "Aerial photos" },
  { href: "#cinematic", label: "Cinematic video" },
  { href: "#social-media", label: "Social videos" },
];

function PackageRows({ packages }: { packages: Package[] }) {
  return (
    <ul className="mx-auto max-w-7xl px-6 md:px-10">
      {packages.map((pkg) => (
        <li
          key={pkg.name}
          className="grid gap-x-10 gap-y-4 border-b border-border py-9 last:border-b-0 md:grid-cols-[16rem_1fr_auto] md:items-center"
        >
          <p className="font-serif text-5xl font-bold sm:text-6xl">
            {pkg.price ? (
              <>
                {pkg.from && (
                  <span className="mr-2 align-middle font-sans text-sm font-medium text-fg-muted">From</span>
                )}
                {pkg.price}
              </>
            ) : (
              <span className="text-3xl sm:text-4xl">Let&rsquo;s talk</span>
            )}
          </p>
          <div>
            <h3 className="font-serif text-2xl font-bold">{pkg.name}</h3>
            <p className="mt-1 max-w-xl leading-relaxed text-fg-muted">{pkg.text}</p>
            {pkg.details && (
              <details className="group mt-3">
                <summary className="inline-block cursor-pointer list-none text-sm font-medium underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                  What&rsquo;s included
                </summary>
                <ul className="mt-4 max-w-xl space-y-2 text-sm leading-relaxed text-fg-muted">
                  {pkg.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-fg-faint" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
          <Link
            href="/book"
            aria-label={`Start a project: ${pkg.name}`}
            className="justify-self-start rounded-full border border-fg/30 px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            Start a Project
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* A service opens on one wide frame, then its packages. */
function Chapter({
  id,
  title,
  line,
  src,
  alt,
  position = "",
  packages,
}: {
  id: string;
  title: string;
  line: string;
  src: string;
  alt: string;
  position?: string;
  packages: Package[];
}) {
  return (
    <section id={id} className="scroll-mt-16">
      <div className="relative flex aspect-[4/5] items-end overflow-hidden sm:aspect-video md:aspect-[2.39/1]">
        <Image src={src} alt={alt} fill sizes="(min-width: 640px) 100vw, 200vw" quality={90} className={`object-cover ${position}`} />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-8 md:px-10 md:pb-12">
          <h2 className="font-serif text-4xl font-bold sm:text-6xl">{title}</h2>
          <p className="mt-3 max-w-md text-lg text-fg/85">{line}</p>
        </div>
      </div>
      <Reveal>
        <PackageRows packages={packages} />
      </Reveal>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />

      <section className="relative flex min-h-[80vh] items-end overflow-hidden">
        <Image
          src="/services/first-light.jpg"
          alt="First light on a Utah mountain range, photographed from a drone"
          fill
          preload
          sizes="(min-width: 640px) 100vw, 200vw"
          quality={90}
          className="object-cover object-[60%_70%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-40 md:px-10 md:pb-20">
          <h1 className="max-w-4xl text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl">
            Drone Photography &amp; Video, Priced Up Front
          </h1>
          <p className="mt-5 max-w-lg text-lg text-fg/85">
            Pick a starting point. You get a final quote before you commit to anything.
          </p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {chapters.map((chapter) => (
              <a
                key={chapter.href}
                href={chapter.href}
                className="font-semibold underline decoration-fg/40 underline-offset-8 hover:decoration-fg"
              >
                {chapter.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="space-y-16 pt-16 md:space-y-24 md:pt-24">
        <Chapter
          id="aerial"
          title="Aerial Photos"
          line="Show the whole place in one look."
          src="/services/lazy-river.jpg"
          alt="A resort lazy river seen from straight above"
          packages={aerial}
        />
        <Chapter
          id="cinematic"
          title="Cinematic Video"
          line="Make people feel it before they get there."
          src="/services/headlights.jpg"
          alt="A truck throwing up desert dust at sunset with its headlights on"
          position="object-[42%_50%] md:object-[50%_45%]"
          packages={cinematic}
        />
        <section id="social-media" className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Reveal>
              <h2 className="font-serif text-4xl font-bold sm:text-6xl">Social Videos</h2>
              <p className="mt-3 max-w-md text-lg text-fg-muted">Vertical clips, edited and ready to post.</p>
            </Reveal>
            <div className="mt-8">
              <VideoWall />
            </div>
          </div>
          <Reveal>
            <PackageRows packages={social} />
          </Reveal>
        </section>
      </div>

      <section className="mt-16 border-y border-border bg-panel md:mt-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 md:px-10">
          <div>
            <h2 className="font-serif text-2xl font-bold">Need it fast?</h2>
            <p className="mt-2 max-w-md leading-relaxed text-fg-muted">
              Rush delivery within 48 hours may be available for an extra 50%. We confirm it before you book.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold">Small job?</h2>
            <p className="mt-2 max-w-md leading-relaxed text-fg-muted">
              Projects start at $175, which covers travel, flight time and editing.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <h2 className="font-serif text-4xl font-bold sm:text-5xl">See It for Your Business</h2>
        </Reveal>
        <ul className="mt-8 border-t border-border">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-border">
              <Link
                href={`/services/${service.slug}`}
                className="group flex items-baseline justify-between gap-6 py-6 font-serif text-xl font-bold sm:text-2xl"
              >
                <span className="underline-offset-8 group-hover:underline">{service.name}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
        <Reveal>
          <h2 className="font-serif text-4xl font-bold sm:text-5xl">Common Questions</h2>
        </Reveal>
        <div className="mt-8">
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>
    </>
  );
}
