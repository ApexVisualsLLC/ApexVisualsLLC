import { pageMetadata, personSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import { PlaceholderPhoto } from "@/components/PlaceholderMedia";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

export const metadata = pageMetadata({
  title: "Russell Bowden, FAA Part 107 Drone Pilot in Provo, UT | Apex Visuals",
  description:
    "Meet Russell Bowden, FAA Part 107 certified drone pilot and cinematographer in Provo, Utah, founder of Apex Visuals LLC and BYU student.",
  path: "/about",
});

const lede = "I'm Russell — the founder of Apex Visuals and the person behind every shot you see here.";

const bio = [
  "I grew up in Maui, Hawaii, and started filming because I couldn't stop noticing things other people walked right past. A canyon nobody had mapped. A waterfall tucked inside a jungle most tourists never find. A desert road that looked completely different from 400 feet in the air. I bought a drone, then a cinema camera, then another drone — and over four years, it grew from a passion into a business.",
  "I moved from Maui to St. George, Utah, where I filmed red rock canyons, and desert roads, and then to Provo, where I'm studying Information Systems full time at BYU. I hold an FAA Part 107 commercial drone license and shoot with only the gear each project actually calls for.",
  "In St. George I created aerial photography, guest-experience photos and promotional videos for Jellystone Zion and Glampers RV — work that showed me how much the right footage changes the way people see a place. Now I bring that to businesses, real estate agents and home builders across Utah County, from Provo and Orem to Lehi, Saratoga Springs and Spanish Fork.",
  "I work with a select number of businesses on a monthly basis to keep their content fresh and their brand visible. My work has taken me from the jungles of Maui to the red rock canyons of Southern Utah — and I bring that same obsessive attention to detail to every client project.",
  "If you're looking for someone who actually cares about the shot — not just the deliverable — let's work together and create something incredible.",
];


const credentials = [
  { label: "License", value: "FAA Part 107 Remote Pilot Certificate" },
  { label: "Based in", value: "Provo, Utah — serving all of Utah County" },
  { label: "Drones", value: "DJI Mavic 4 Pro, DJI Avata 360, iFlight ProTek35 cinewhoop for FPV" },
  { label: "Camera", value: "Sony A7 IV for ground and brand footage" },
  { label: "Clients", value: "Jellystone Zion, Glampers RV, local businesses" },
];

export default function AboutPage() {
  return (
    <div>
      <JsonLd data={personSchema()} />
      <PlaceholderPhoto
        label="Russell on location"
        src="/about-hero-lake-ridge.jpg"
        alt="Russell standing on a rocky ridge above a mountain lake, with autumn color on the slopes and clouds drifting across the peaks"
        priority
        labelPosition="bottom"
        className="h-[55vh] min-h-[360px] w-full [&_img]:object-[center_75%]"
      />

      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow>The Person Behind the Lens</Eyebrow>
            <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">About Russell</h1>

            <p className="mt-8 font-serif text-2xl font-medium leading-snug text-fg sm:text-3xl">
              {lede}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <PlaceholderPhoto
              label="Portrait of Russell"
              src="/about-portrait-golden-hour.jpg"
              alt="Portrait of Russell in warm golden-hour light against a clear blue sky"
              className="aspect-[4/5] w-full rounded-2xl [&_img]:object-[center_25%]"
            />
          </Reveal>
        </div>

        <div className="mt-12 max-w-3xl space-y-5 text-fg-muted">
          {bio.map((paragraph, i) => (
            <Reveal key={i} delay={i * 60}>
              <p className="leading-relaxed">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <section className="mt-16 max-w-3xl border-t border-border pt-12">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">Credentials &amp; gear</h2>
            <dl className="mt-6 divide-y divide-border rounded-2xl border border-border">
              {credentials.map((c) => (
                <div key={c.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-fg-faint">{c.label}</dt>
                  <dd className="text-sm text-fg-muted">{c.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-fg-muted">
              See what I offer:{" "}
              <Link href="/services/real-estate-drone-photography" className="underline hover:text-fg">real estate aerials</Link>,{" "}
              <Link href="/services/construction-progress" className="underline hover:text-fg">construction progress</Link>,{" "}
              <Link href="/services/fpv-fly-throughs" className="underline hover:text-fg">FPV fly-throughs</Link> and{" "}
              <Link href="/services/brand-films" className="underline hover:text-fg">brand films</Link>.
            </p>
          </section>
        </Reveal>
      </div>

      <section className="border-t border-border bg-panel">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-fg-faint">
              — Action —
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              Let&apos;s make something worth watching.
            </h2>

            <Magnetic className="mt-10 inline-block">
              <Link
                href="/book"
                className="group relative inline-block border border-fg/50 px-9 py-4 text-sm font-semibold tracking-wide text-fg transition-colors duration-300 hover:bg-fg hover:text-bg"
              >
                <span className="pointer-events-none absolute -left-2.5 -top-2.5 h-4 w-4 border-l border-t border-fg/50 transition-colors duration-300 group-hover:border-fg" />
                <span className="pointer-events-none absolute -right-2.5 -top-2.5 h-4 w-4 border-r border-t border-fg/50 transition-colors duration-300 group-hover:border-fg" />
                <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-4 w-4 border-b border-l border-fg/50 transition-colors duration-300 group-hover:border-fg" />
                <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-4 w-4 border-b border-r border-fg/50 transition-colors duration-300 group-hover:border-fg" />
                Start a Project
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
