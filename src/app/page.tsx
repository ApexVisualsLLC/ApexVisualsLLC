import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Parallax from "@/components/Parallax";
import CursorGlow from "@/components/CursorGlow";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import ProcessSteps from "@/components/ProcessSteps";
import WhyApexVisuals from "@/components/WhyApexVisuals";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import ViewfinderHUD from "@/components/ViewfinderHUD";
import BookingStatus from "@/components/BookingStatus";
import Magnetic from "@/components/Magnetic";
import { PlaceholderPhoto } from "@/components/PlaceholderMedia";
import FeaturedWork from "@/components/FeaturedWork";
import FeaturedProject from "@/components/FeaturedProject";

export const metadata = pageMetadata({
  title: "Drone Photography & Video in Provo, Utah | Apex Visuals LLC",
  description:
    "FAA Part 107 certified drone photography and cinematic video in Provo and Utah County. Real estate aerials from $175, construction progress, FPV fly-throughs, brand films and social content.",
  path: "/",
});

const services = [
  {
    title: "Real Estate Aerials",
    description: "Aerial listing photos from $175 and photo + video bundles for $300, delivered in days.",
    href: "/services/real-estate-drone-photography",
  },
  {
    title: "Construction Progress",
    description: "Recurring flyovers from the same angles for builders, developers and contractors.",
    href: "/services/construction-progress",
  },
  {
    title: "Social Media Content",
    description: "Short-form Reels, TikToks, and monthly retainers — ready to post, every month.",
    href: "/services/social-media-content",
    badge: "Most Popular",
  },
  {
    title: "Cinematic Brand Films",
    description: "Drone and ground footage combined into a produced, story-driven brand film.",
    href: "/services/brand-films",
  },
  {
    title: "FPV Fly-Throughs",
    description: "One continuous shot that flies from outside, through the door and through your space.",
    href: "/services/fpv-fly-throughs",
  },
  {
    title: "Resorts & Campgrounds",
    description: "Aerial, guest-experience and promotional content, as done for Jellystone Zion.",
    href: "/services/resorts-and-campgrounds",
  },
];

export default function HomePage() {
  return (
    <>
      <CursorGlow className="flex min-h-[92vh] items-center justify-center overflow-hidden">
        <Parallax className="absolute inset-0 -top-24 h-[calc(100%+12rem)]" speed={0.25}>
          <PlaceholderPhoto
            label="Hero background — Russell's landscape shot"
            src="/hero-timp-sunset.jpg"
            alt="Mount Timpanogos lit by sunset light under dramatic pink clouds, captured by Apex Visuals LLC"
            priority
            labelPosition="bottom"
            className="h-full w-full [&_img]:object-[center_38%]"
            filterClassName="[filter:sepia(0.35)_contrast(1.08)_brightness(0.96)_saturate(1.25)]"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-bg" />
        <ViewfinderHUD />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <h1 className="mx-auto flex w-fit items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-fg-faint">
            <span aria-hidden="true" className="h-px w-6 bg-fg-faint" />
            Drone Photography &amp; Video — Provo &amp; Utah County
          </h1>
          <p className="mt-5 font-serif text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            We See What Others Miss.
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-base text-fg-muted sm:text-lg">
            Drone photography, cinematic video and recurring social media content for businesses
            in Provo, Orem, Lehi and Utah County. Work directly with Russell Bowden, an FAA
            Part 107 certified drone pilot, from planning through final delivery.
          </p>
          <Magnetic className="mt-10 inline-block">
            <Link
              href="/book"
              className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
            >
              START A PROJECT
            </Link>
          </Magnetic>
          <div className="mt-6 flex justify-center">
            <BookingStatus />
          </div>
        </div>
      </CursorGlow>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow>Our Services</Eyebrow>
          <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">What We Offer</h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <Link
                href={service.href}
                className={`group relative flex h-full flex-col justify-between rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)] ${
                  service.badge
                    ? "border-fg/40 bg-panel"
                    : "border-border hover:border-fg/30"
                }`}
              >
                {service.badge && (
                  <span className="absolute -top-3 left-8 rounded-full bg-fg px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-bg">
                    {service.badge}
                  </span>
                )}
                <div>
                  <h3 className="font-serif text-2xl font-bold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                    {service.description}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center text-sm font-medium text-fg transition-transform group-hover:translate-x-1">
                  Learn more →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="featured-project" className="scroll-mt-16 border-t border-border bg-panel">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <FeaturedProject />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <Eyebrow>Why Apex Visuals</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              What You Actually Get
            </h2>
          </Reveal>

          <div className="mt-12">
            <WhyApexVisuals />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-panel">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <Eyebrow>How It Works</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              From Booking to Delivery
            </h2>
          </Reveal>

          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>Selected Projects</Eyebrow>
                <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Featured Work</h2>
              </div>
              <Link href="/work" className="text-sm font-medium text-fg-muted hover:text-fg">
                View full portfolio →
              </Link>
            </div>
          </Reveal>

          <FeaturedWork />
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

      <p className="border-t border-border py-8 text-center text-sm text-fg-muted">
        Serving Utah businesses with monthly content partnerships.
      </p>

      <section className="border-t border-border bg-panel">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <Reveal>
            <h2 className="font-serif text-4xl font-bold sm:text-5xl">
              Ready to elevate your brand?
            </h2>
            <Magnetic className="mt-10 inline-block">
              <Link
                href="/book"
                className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
              >
                START A PROJECT
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  );
}
