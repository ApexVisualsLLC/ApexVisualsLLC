import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BigQuote from "@/components/BigQuote";
import Eyebrow from "@/components/Eyebrow";
import MakeYours from "@/components/MakeYours";
import Reveal from "@/components/Reveal";
import FilmHero from "@/components/FilmHero";
import JellystoneVideos from "@/components/JellystoneVideos";
import SocialVideos from "@/components/SocialVideos";
import Magnetic from "@/components/Magnetic";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/FaqList";
import { PlaceholderPhoto } from "@/components/PlaceholderMedia";
import { services, getService } from "@/lib/services";
import { pageMetadata, serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { featuredTestimonial, socialTestimonial } from "@/lib/testimonials";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  /* Brand films has its own page in ../brand-films. */
  return services.filter((s) => s.slug !== "brand-films").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const isResort = slug === "resorts-and-campgrounds";
  const isSocial = slug === "social-media-content";
  /* These two open with film and carry the page title there. */
  const hasOwnOpening = isResort || isSocial;
  const clientQuote = isResort ? featuredTestimonial : isSocial ? socialTestimonial : null;
  const related = service.related.map((r) => getService(r)).filter((s) => s !== undefined);

  return (
    <div>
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

      {isResort ? (
        <>
          <FilmHero
            src="/videos/resort-top.mp4"
            phoneSrc="/videos/resort-top-phone.mp4"
            poster="/videos/posters/resort-top.jpg"
            alt="Drone view of the lazy river, pools and water slides at Jellystone Zion, filmed by Apex Visuals"
            height="min-h-[92svh]"
            shade="bg-[linear-gradient(to_top,var(--color-bg),rgb(0_0_0/0.62)_45%,rgb(0_0_0/0.35)_75%,rgb(0_0_0/0.45))] sm:bg-[linear-gradient(to_top,var(--color-bg),transparent_50%),linear-gradient(to_bottom,rgb(0_0_0/0.45),transparent_25%),linear-gradient(to_right,rgb(0_0_0/0.65),rgb(0_0_0/0.4)_45%,transparent_85%)]"
          >
            <h1 className="max-w-4xl text-balance font-serif text-4xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
              {service.h1}
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-fg/85 sm:text-lg">{service.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 pr-14">
              <Magnetic className="inline-block">
                <Link
                  href="/book"
                  className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
                >
                  Start a Project
                </Link>
              </Magnetic>
              <span className="text-sm font-semibold text-fg/85">Video starting at $400</span>
            </div>
          </FilmHero>
          <section className="mx-auto max-w-7xl px-6 pt-20 md:px-10 md:pt-28" aria-label="Videos">
            <JellystoneVideos heading="Made for Jellystone Zion" />
            <Link href="/work/jellystone-zion" className="tap mt-8 inline-block text-sm font-medium text-fg-muted hover:text-fg">
              See the whole project <span aria-hidden="true">&rarr;</span>
            </Link>
          </section>
        </>
      ) : isSocial ? (
        <SocialVideos heading={service.h1} intro={service.intro} price="Videos starting at $300" />
      ) : (
        <PlaceholderPhoto
          label={service.name}
          src={service.heroImage.src}
          alt={service.heroImage.alt}
          priority
          labelPosition="bottom"
          className="h-[42vh] min-h-[300px] w-full"
        />
      )}

      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <nav aria-label="Breadcrumb" className="text-sm text-fg-faint">
            <Link href="/services" className="hover:text-fg">
              Services
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{service.name}</span>
          </nav>
          {!hasOwnOpening && (
            <>
              <Eyebrow className="mt-8">{service.eyebrow}</Eyebrow>
              <h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold sm:text-5xl">{service.h1}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted">{service.intro}</p>
            </>
          )}
          <p className="mt-4 text-sm text-fg-faint">
            FAA Part 107 certified · Based in {site.city}, serving all of Utah County
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">Who it&apos;s for</h2>
            <ul className="mt-6 space-y-3 text-fg-muted">
              {service.whoFor.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-fg-faint" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">What&apos;s included</h2>
            <ul className="mt-6 space-y-3 text-fg-muted">
              {service.included.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-fg-faint" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {clientQuote && (
          <Reveal>
            <div className="mt-24">
              <BigQuote {...clientQuote} />
            </div>
          </Reveal>
        )}

        <section className="mt-20 border-t border-border pt-16">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Packages</h2>
          </Reveal>
          <div
            className={`mt-10 grid gap-6 ${service.packages.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
          >
            {service.packages.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 100}>
                <div className="flex h-full flex-col rounded-2xl border border-border p-8">
                  <h3 className="font-serif text-xl font-bold">{pkg.name}</h3>
                  <p className="mt-2 text-lg font-semibold text-fg">{pkg.price}</p>
                  <ul className="mt-4 flex-1 space-y-2 text-sm text-fg-muted">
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
          <p className="mt-6 text-sm text-fg-faint">
            Every project gets a clear quote before you commit. See{" "}
            <Link href="/services" className="underline hover:text-fg">
              all services and pricing
            </Link>
            .
          </p>
        </section>

        <section className="mt-20 border-t border-border pt-16">
          <Reveal>
            <Eyebrow>How It Works</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">From booking to delivery</h2>
          </Reveal>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {service.process.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 100} className="h-full rounded-2xl border border-border p-8">
                  <span className="font-serif text-lg text-fg-faint">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 border-t border-border pt-16">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              {service.name}: common questions
            </h2>
          </Reveal>
          <div className="mt-8">
            <FaqList items={service.faqs} />
          </div>
          <p className="mt-6 text-sm text-fg-faint">
            More answers on the{" "}
            <Link href="/faq" className="underline hover:text-fg">
              FAQ page
            </Link>
            .
          </p>
        </section>

        {related.length > 0 && (
          <section className="mt-20 border-t border-border pt-16">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">Related services</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="rounded-2xl border border-border p-6 transition-colors hover:border-fg/30"
                >
                  <span className="font-serif text-xl font-bold">{r.name}</span>
                  <span className="mt-2 block text-sm text-fg-muted">{r.description}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <MakeYours second={{ href: "/work", text: "See Our Work" }} />
    </div>
  );
}
