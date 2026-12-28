import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import BookingStatus from "@/components/BookingStatus";
import ContactForm from "@/components/ContactForm";
import FilmHero from "@/components/FilmHero";
import Reveal from "@/components/Reveal";

const steps = [
  { title: "You tell us the idea", text: "A few lines is plenty. A date and a place help." },
  { title: "We reply within 24 hours", text: "Sometimes with a quick question or two." },
  { title: "You get a clear quote", text: "You know the price before you commit to anything." },
];

const ways = [
  { label: "Email", value: "apexvisualsutah@gmail.com", href: "mailto:apexvisualsutah@gmail.com" },
  { label: "Call", value: "(808) 866-4664", href: "tel:+18088664664", note: site.phoneNote },
  { label: "Instagram", value: "@russ_filmz", href: "https://www.instagram.com/russ_filmz/" },
];

export const metadata = pageMetadata({
  title: "Get a Drone Photo or Video Quote in Provo, Utah | Apex Visuals",
  description:
    "Tell us about your project and get a quote for drone photography, business video or social media video in Provo and Utah County. Replies within 24 hours.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <FilmHero
        src="/videos/contact-top.mp4"
        phoneSrc="/videos/contact-top-phone.mp4"
        poster="/videos/posters/contact-top.jpg"
        alt="A drone rising past a tall waterfall on a canyon cliff"
        height="min-h-[78svh]"
        shade="bg-gradient-to-t from-bg via-black/20 to-black/30"
      >
        <BookingStatus className="!text-fg/85" />
        <h1 className="mt-5 max-w-4xl text-balance font-serif text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          Let&apos;s Work Together
        </h1>
        <p className="mt-6 max-w-xl text-balance pr-14 text-lg leading-relaxed text-fg/85">
          Tell us what you want people to see. We&apos;ll reply within 24 hours.
        </p>
      </FilmHero>

      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <section aria-labelledby="write" className="lg:order-2">
          <h2 id="write" className="mb-8 font-serif text-4xl font-bold sm:text-5xl">
            Tell us about it
          </h2>
          <ContactForm />
        </section>

        <div className="lg:order-1">
          <Reveal>
            <section aria-labelledby="next">
              <h2 id="next" className="font-serif text-3xl font-bold">
                What happens next
              </h2>
              <ol className="mt-8 space-y-7">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-5">
                    <span aria-hidden="true" className="font-serif text-3xl font-bold leading-none text-fg-faint">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-medium">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="direct" className="mt-14">
              <h2 id="direct" className="font-serif text-3xl font-bold">
                Or reach us directly
              </h2>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {ways.map((way) => (
                  <li key={way.label}>
                    <a
                      href={way.href}
                      {...(way.href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center justify-between gap-4 py-5"
                    >
                      <span>
                        <span className="block text-sm text-fg-muted">{way.label}</span>
                        <span className="mt-0.5 block font-medium">
                          {way.value}
                          {way.note && <span className="whitespace-nowrap text-xs font-normal text-fg-muted"> {way.note}</span>}
                        </span>
                      </span>
                      <span aria-hidden="true" className="text-fg-muted transition-transform motion-safe:group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-fg-muted">
                Already know what you want?{" "}
                <Link href="/book" className="tap font-medium text-fg underline underline-offset-4 hover:text-fg/80">
                  Start a project and pick a time
                </Link>
              </p>
            </section>
          </Reveal>
        </div>
      </div>
    </>
  );
}
