import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import MakeYours from "@/components/MakeYours";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import Magnetic from "@/components/Magnetic";
import PackageComparison from "@/components/PackageComparison";
import PhotoSlideshow from "@/components/PhotoSlideshow";
import FilmHero from "@/components/FilmHero";
import FilmFrame from "@/components/FilmFrame";
import VideoWall from "@/components/VideoWall";
import FeaturedProject from "@/components/FeaturedProject";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/services";
import { generalFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Drone Photo & Video Prices in Provo, Utah | Apex Visuals",
  description:
    "Drone photography from $175, photo + video bundles from $300, cinematic video from $400 and social media video from $300. Serving Provo and Utah County.",
  path: "/services",
});

type Tier = {
  name: string;
  price: string;
  description: string;
  /* Itemised inclusions, shown as a short list under the description. */
  features?: string[];
  /* Small print under the list, e.g. what needs a separate quote. */
  note?: string;
};

const aerialTiers: Tier[] = [
  {
    name: "Starter",
    price: "Starting at $175",
    description:
      "Up to 15 edited aerial photos for property listings, resort amenities and local business marketing. Delivered within 5 business days. Final scope is confirmed before booking.",
  },
  {
    name: "Photos + Aerial Video Bundle",
    price: "Starting at $300",
    description: "Edited aerial photos and a short aerial highlight video from a single visit.",
    features: [
      "Up to 15 edited aerial photos",
      "One edited 30-second aerial highlight video",
      "One location, one visit, up to one hour on-site",
      "One format: horizontal or vertical, chosen by the client",
      "Delivery within 7 business days",
      "One round of minor video revisions",
    ],
    note: "Ground footage, interviews, additional locations and extra video formats require a separate quote.",
  },
  {
    name: "Custom",
    price: "Let's Talk",
    description: "Full property or event coverage, large commercial projects. Contact for quote.",
  },
];

const cinematicTiers: Tier[] = [
  {
    name: "Essential",
    price: "Starting at $400",
    description: "Up to 2 hours shooting, drone and ground footage, professionally edited 60-90 second video with music. Delivered within 7 business days.",
  },
  {
    name: "Premium",
    price: "Starting at $650",
    description: "Up to 4 hours shooting, full cinematic production with drone and Sony A7 IV, 2-3 minute produced video, color graded with music. Delivered within 7 business days.",
  },
  {
    name: "Custom",
    price: "Let's Talk",
    description: "Brand films, event coverage, commercial productions. Contact for quote.",
  },
];

const socialTiers: Tier[] = [
  {
    name: "Social Media Video Shoot",
    price: "Starting at $300",
    description: "One shoot at your location, edited into vertical videos that are ready to post. We agree on the number of videos before you book.",
  },
  {
    name: "Add to Another Shoot",
    price: "Let's Talk",
    description: "Add vertical social media videos to an aerial or cinematic shoot. Contact for quote.",
  },
];

function TierCard({ tier }: { tier: Tier }) {
  return (
    <div
      className="flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)] border-border hover:border-fg/30"
    >
      <h3 className="font-serif text-xl font-bold">{tier.name}</h3>
      <p className="mt-2 text-lg font-semibold text-fg">{tier.price}</p>
      <div className="mt-4 flex-1">
        <p className="text-sm leading-relaxed text-fg-muted">{tier.description}</p>
        {tier.features && (
          <ul className="mt-4 space-y-2 text-sm text-fg-muted">
            {tier.features.map((feature) => (
              <li key={feature} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-fg-faint" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
        {tier.note && <p className="mt-4 text-xs leading-relaxed text-fg-faint">{tier.note}</p>}
      </div>
      <Magnetic className="mt-8 inline-block">
        <Link
          href="/book"
          className="inline-block rounded-full border border-fg/30 px-5 py-2.5 text-center text-sm font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
        >
          Start a Project
        </Link>
      </Magnetic>
    </div>
  );
}

function PackageSection({
  id,
  number,
  title,
  tiers,
  crossLink = true,
  children,
}: {
  id: string;
  number: string;
  title: string;
  tiers: Tier[];
  crossLink?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 first:pt-0">
      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-serif text-lg text-fg-faint">{number}</span>
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">{title}</h2>
        </div>
      </Reveal>

      {children && (
        <Reveal delay={80}>
          <div className="mt-6">{children}</div>
        </Reveal>
      )}

      <div className={`mt-8 grid gap-6 ${tiers.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {tiers.map((tier, i) => (
          <Reveal key={tier.name} delay={i * 100}>
            <TierCard tier={tier} />
          </Reveal>
        ))}
      </div>

      {crossLink && (
        <Link
          href="#social-media"
          className="tap mt-6 inline-block text-sm font-medium text-fg-muted hover:text-fg"
        >
          Or see social media video →
        </Link>
      )}
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />

      <FilmHero
        src="/videos/services-top-2.mp4"
        phoneSrc="/videos/services-top-2-phone.mp4"
        poster="/videos/posters/services-top-2.jpg"
        alt="First light on a mountain lake, filmed from a drone"
        height="min-h-[78svh]"
        shade="bg-[linear-gradient(to_top,var(--color-bg),transparent_45%),linear-gradient(to_bottom,rgb(0_0_0/0.45),transparent_25%),linear-gradient(to_right,rgb(0_0_0/0.65),rgb(0_0_0/0.4)_45%,transparent_85%)]"
      >
        <Eyebrow>Pricing</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-balance font-serif text-4xl font-bold leading-tight sm:text-6xl">
          Drone Photography &amp; Video Services and Pricing
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-fg/85">
          Every project starts with a conversation. Pricing below reflects typical project scope.
          Final quotes depend on your specific needs.
        </p>
      </FilmHero>

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-4 md:px-10 md:pb-28">
        <Reveal delay={60}>
          <nav aria-label="Services" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-xl border border-border px-5 py-4 text-sm font-medium text-fg-muted transition-colors hover:border-fg/30 hover:text-fg"
              >
                {s.name} →
              </Link>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12">
            <PackageComparison />
          </div>
        </Reveal>

        <div className="mt-8 divide-y divide-border">
          <PackageSection id="aerial" number="01" title="Aerial Photography" tiers={aerialTiers}>
            <PhotoSlideshow />
          </PackageSection>
          <PackageSection id="cinematic" number="02" title="Cinematic Video" tiers={cinematicTiers}>
            <FilmFrame
              src="/videos/services-cinematic.mp4"
              phoneSrc="/videos/services-cinematic-phone.mp4"
              poster="/videos/posters/services-cinematic.jpg"
              alt="A truck kicking up desert dust at sunset with its headlights on"
            />
          </PackageSection>
          <PackageSection
            id="social-media"
            number="03"
            title="Social Media Content"
            tiers={socialTiers}
            crossLink={false}
          >
            <VideoWall />
          </PackageSection>
        </div>

        <Reveal>
          <div className="mt-6 rounded-2xl border border-border bg-panel p-6 text-sm text-fg-muted">
            <p>
              <span className="font-semibold text-fg">Rush delivery</span> may be available within
              48 hours for an additional 50%, subject to confirmation before booking.
            </p>
            <p className="mt-2">
              <span className="font-semibold text-fg">Minimum project fee: $175.</span> Every
              project — however small — involves travel, flight time, FAA-licensed piloting,
              professional camera and drone equipment, and editing, so this covers the baseline
              cost of doing it right. Projects with video start at $300.
            </p>
          </div>
        </Reveal>

        <div id="featured-project" className="mt-24 scroll-mt-16 border-t border-border pt-20">
          <FeaturedProject />
        </div>

        <div className="mt-24">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Common Questions</h2>
          </Reveal>

          <div className="mt-8">
            <Reveal>
              <Faq />
            </Reveal>
          </div>
        </div>
      </div>

      <MakeYours second={{ href: "/work", text: "See Our Work" }} />
    </>
  );
}
