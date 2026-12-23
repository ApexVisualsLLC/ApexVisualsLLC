import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import JellystoneVideos from "@/components/JellystoneVideos";
import { pageMetadata } from "@/lib/seo";

const siteUrl = "https://apexvisualsutah.com";
const path = "/work/jellystone-zion";

const title = "Jellystone Zion Resort Photography & Video | Apex Visuals";
const description =
  "Explore Apex Visuals’ aerial photos, guest-experience imagery and promotional video work for Jellystone Zion. Plan photo and video coverage for your resort.";

export const metadata: Metadata = pageMetadata({ title, description, path });

const PHOTO_GRADE = "[filter:sepia(0.2)_contrast(1.05)_saturate(1.05)]";

const abilities = [
  "Aerial photos that show the whole property and how it is laid out",
  "Photos and video of guests enjoying pools, events and activities",
  "Promotional videos for your website, on-site screens and ads",
  "Vertical clips, edited and ready for social media",
];

// Only properties that can be read straight from the actual video asset (Russell's YouTube upload):
// title, his own description, the upload timestamp and the embed URL. Duration is left out on
// purpose — YouTube reports 14 s in one place and 15 s in another, so it isn't stated.
const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Jellystone Zion Camp-Resort — Park Highlight Video",
  description:
    "A look at the guest experience at Jellystone Zion Camp-Resort in Hurricane, Utah, near St. George — pool deck activities at golden hour.",
  thumbnailUrl: [`${siteUrl}/jellystone/park-highlight-poster.jpg`],
  uploadDate: "2026-08-31T15:27:22-07:00",
  embedUrl: "https://www.youtube.com/embed/OIJLkrlNbNk",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Work", item: `${siteUrl}/work` },
    { "@type": "ListItem", position: 3, name: "Jellystone Zion", item: `${siteUrl}${path}` },
  ],
};

function Photo({
  src,
  alt,
  sizes,
  first = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  /* The top photo loads right away; the rest wait until they are close. */
  first?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className={`relative aspect-video overflow-hidden rounded-2xl ${PHOTO_GRADE}`}>
        <Image src={src} alt={alt} fill sizes={sizes} quality={90} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : "auto"} className="object-cover" />
      </div>
    </figure>
  );
}

export default function JellystoneZionPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Reveal>
        <Link href="/work" className="text-sm font-medium text-fg-muted transition-colors hover:text-fg">
          <span aria-hidden="true">&larr;</span> All work
        </Link>
        <Eyebrow className="mt-8">Example Project</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold sm:text-5xl">
          Resort Photography &amp; Video
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
          Aerial photos, guest moments and promotional videos for Jellystone Zion, a Utah
          camp-resort and water park.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Photo
            className="md:col-span-2"
            first
            src="/jellystone/aerial-lazy-river.jpg"
            alt="Wide aerial view of the Jellystone Zion water park: lazy river, shade structures and the slide tower under a summer sky"
            sizes="(min-width: 1152px) 1100px, 100vw"
          />
          <Photo
            src="/jellystone/aerial-waterpark-topdown.jpg"
            alt="Top-down aerial of the Jellystone Zion water park, with the lazy river, pools and slide complex laid out like a site plan"
            sizes="(min-width: 768px) 540px, 100vw"
          />
          <Photo
            src="/jellystone/ground-crowd-golden-hour.jpg"
            alt="Guests joining an activity on the pool deck at golden hour, with the slide tower and palm trees behind them"
            sizes="(min-width: 768px) 540px, 100vw"
          />
        </div>
      </Reveal>

      <section className="mt-16" aria-label="Videos">
        <JellystoneVideos />
      </section>

      <section className="mt-20" aria-labelledby="for-you">
        <Reveal>
          <h2 id="for-you" className="font-serif text-2xl font-bold sm:text-3xl">
            What we can do for your property
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-3 text-fg-muted sm:grid-cols-2">
            {abilities.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-fg-faint" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mt-20 border-t border-border pt-16" aria-labelledby="similar-project">
        <Reveal>
          <h2 id="similar-project" className="font-serif text-2xl font-bold sm:text-3xl">
            Planning something similar?
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">
            Resorts, campgrounds and water parks can book a single shoot &mdash; aerial photos, a
            promotional video, or both. Tell us what you have in mind and you&apos;ll get a clear
            quote before anything is scheduled.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link
                href="/book"
                className="inline-block rounded-full bg-fg px-6 py-3 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
              >
                Start a Project
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/services/resorts-and-campgrounds"
                className="inline-block rounded-full border border-fg/30 px-6 py-3 text-sm font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
              >
                See resort and campground services
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
