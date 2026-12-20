import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/FaqList";
import { PlaceholderPhoto } from "@/components/PlaceholderMedia";
import { services, getService } from "@/lib/services";
import { pageMetadata, serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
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

      <PlaceholderPhoto
        label={service.name}
        src={service.heroImage.src}
        alt={service.heroImage.alt}
        priority
        labelPosition="bottom"
        className="h-[42vh] min-h-[300px] w-full"
      />

      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <nav aria-label="Breadcrumb" className="text-sm text-fg-faint">
            <Link href="/services" className="hover:text-fg">
              Services
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{service.name}</span>
          </nav>
          <Eyebrow className="mt-8">{service.eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold sm:text-5xl">{service.h1}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted">{service.intro}</p>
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
              <Reveal key={step.title} delay={i * 100}>
                <li className="h-full rounded-2xl border border-border p-8">
                  <span className="font-serif text-lg text-fg-faint">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{step.text}</p>
                </li>
              </Reveal>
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

        <section className="mt-20 rounded-2xl border border-border bg-panel p-10 text-center">
          <h2 className="font-serif text-3xl font-bold">Ready to get started?</h2>
          <p className="mx-auto mt-3 max-w-xl text-fg-muted">
            Tell us about your project and pick a time. You&apos;ll get a confirmation within 24 hours.
          </p>
          <Magnetic className="mt-8 inline-block">
            <Link
              href="/book"
              className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
            >
              START A PROJECT
            </Link>
          </Magnetic>
        </section>
      </div>
    </div>
  );
}
