import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Drone Photography in Utah County: Provo, Orem, Lehi | Apex Visuals",
  description:
    "Provo-based drone photography and video for all of Utah County and places within about an hour, including Salt Lake City, Park City and Heber City.",
  path: "/areas/utah-county",
});

/* Only facts that are true and useful to someone hiring a drone pilot in that area.
   Don't turn these into copy-paste city pages: Google treats those as spam. */
const areas = [
  {
    name: "Provo & Orem",
    text: "Home base. Much of west Provo, Orem and the Utah Lake shoreline sits in or near the controlled airspace around Provo Airport, so flights there are planned with FAA authorization (usually approved quickly through LAANC). Shoots near LaVell Edwards Stadium are scheduled away from BYU home football games.",
  },
  {
    name: "Lehi, American Fork & Pleasant Grove",
    text: "North Utah County's tech corridor and fast-growing neighborhoods. A strong fit for real estate aerials, company brand films for Silicon Slopes businesses and construction progress content.",
  },
  {
    name: "Saratoga Springs & Eagle Mountain",
    text: "Utah's two fastest-growing cities over 20,000 people in 2024-25, according to state population estimates. New subdivisions here are ideal for builder progress flyovers and community marketing videos.",
  },
  {
    name: "Vineyard",
    text: "Home to Utah City, a 700-acre development on the former Geneva Steel site with a greenway running from the FrontRunner station to Utah Lake. Lakefront and new-construction projects here are well suited to aerial coverage.",
  },
  {
    name: "Springville, Mapleton, Spanish Fork & Salem",
    text: "South Utah County's growing communities, with larger lots, foothill views and new construction. Salem and Mapleton led Utah's mid-sized cities in growth in 2024-25.",
  },
  {
    name: "Lindon & the rest of Utah Valley",
    text: "Anywhere in Utah County is a short drive from Provo. Places within about an hour, such as Salt Lake City, Park City and Heber City, are welcome too. Farther out in Utah, we take on large projects. Any travel cost is in your quote.",
  },
];

export default function UtahCountyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-28">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Utah County", path: "/areas/utah-county" },
        ])}
      />
      <Reveal>
        <Eyebrow>Service Area</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
          Drone Photography &amp; Video Across Utah County
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted">
          Apex Visuals is based in Provo and works throughout Utah County. Every flight is planned
          by an FAA Part 107 certified pilot who checks the local airspace, gets authorization where
          it&apos;s needed and schedules around events like BYU home games.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {areas.map((area, i) => (
          <Reveal key={area.name} delay={(i % 2) * 100}>
            <section className="h-full rounded-2xl border border-border p-8">
              <h2 className="font-serif text-2xl font-bold">{area.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{area.text}</p>
            </section>
          </Reveal>
        ))}
      </div>

      <section className="mt-20 border-t border-border pt-16">
        <h2 className="font-serif text-3xl font-bold">Services available everywhere in Utah County</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="block rounded-2xl border border-border p-6 transition-colors hover:border-fg/30"
              >
                <span className="font-serif text-lg font-bold">{s.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-12 text-xs leading-relaxed text-fg-faint">
        Population figures:{" "}
        <a
          href="https://www.deseret.com/utah/2026/05/05/utah-fastest-growing-cities-population-growth/"
          className="underline hover:text-fg"
          rel="noopener noreferrer"
          target="_blank"
        >
          Deseret News, May 2026
        </a>
        . Utah City details:{" "}
        <a
          href="https://www.ksl.com/article/51486539/heres-how-the-urban-core-development-utah-city-is-shaping-up"
          className="underline hover:text-fg"
          rel="noopener noreferrer"
          target="_blank"
        >
          KSL
        </a>
        .
      </p>

      <div className="mt-16 text-center">
        <Magnetic className="inline-block">
          <Link
            href="/book"
            className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
          >
            START A PROJECT
          </Link>
        </Magnetic>
      </div>
    </div>
  );
}
