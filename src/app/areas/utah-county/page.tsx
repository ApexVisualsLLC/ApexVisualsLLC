import Link from "next/link";
import ExampleProjects from "@/components/ExampleProjects";
import FaqList from "@/components/FaqList";
import FilmHero from "@/components/FilmHero";
import MakeYours from "@/components/MakeYours";
import Reveal from "@/components/Reveal";
import ServiceTiles from "@/components/ServiceTiles";
import JsonLd from "@/components/JsonLd";
import { allFaqs } from "@/lib/faqs";
import { pageMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";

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
    text: "North Utah County's tech corridor and fast-growing neighborhoods. A strong fit for real estate aerials, brand films for local companies and construction progress content.",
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

/* Answers people around Provo ask for most. They come from the shared list so every page matches. */
const localQuestions = [
  "What areas do you serve?",
  "How much does real estate drone photography cost in Utah County?",
  "Is there a minimum project fee?",
  "Is there a travel fee?",
  "Can you fly near Provo Airport?",
  "How long does delivery take?",
];
const localFaqs = localQuestions.flatMap((question) => allFaqs.filter((f) => f.question === question));

export default function UtahCountyPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Utah County", path: "/areas/utah-county" },
          ]),
          faqSchema(localFaqs),
        ]}
      />

      <FilmHero
        src="/videos/valley-top.mp4"
        phoneSrc="/videos/valley-top-phone.mp4"
        poster="/videos/posters/valley-top.jpg"
        alt="Sunset over Utah Lake and Utah Valley, filmed from the foothills near Provo"
        height="min-h-[90svh]"
        shade="bg-gradient-to-t from-bg via-black/25 to-black/30"
      >
        <h1 className="max-w-4xl text-balance font-serif text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Drone Photography &amp; Video in Provo and Utah County
        </h1>
        <p className="mt-6 max-w-xl text-balance pr-14 text-lg leading-relaxed text-fg/85">
          This is home. We film all over the valley, and anywhere within about an hour of Provo.
        </p>
      </FilmHero>

      <section aria-labelledby="film">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-20 md:px-10 md:pb-16 md:pt-28">
          <Reveal>
            <h2 id="film" className="font-serif text-4xl font-bold sm:text-5xl">
              What we can film for you
            </h2>
          </Reveal>
        </div>
        <ServiceTiles />
        <p className="mx-auto max-w-7xl px-6 pt-10 text-lg text-fg-muted md:px-10">
          Need more than drone footage? Meet your{" "}
          <Link href="/services/brand-films" className="tap underline hover:text-fg">
            videographer in Provo
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="cost">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="cost" className="font-serif text-4xl font-bold sm:text-5xl">
              What it costs
            </h2>
          </Reveal>
          <div className="mt-10">
            <ExampleProjects />
          </div>
        </div>
      </section>

      <section aria-labelledby="where" className="border-t border-border bg-panel">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="where" className="font-serif text-4xl font-bold sm:text-5xl">
              Where we work
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">
              An FAA Part 107 certified pilot plans every flight, checks the airspace and gets
              authorization where it&apos;s needed.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((area, i) => (
              <Reveal key={area.name} delay={(i % 3) * 80}>
                <div className="border-t border-fg/20 pt-5">
                  <h3 className="font-serif text-2xl font-bold">{area.name}</h3>
                  <p className="mt-3 leading-relaxed text-fg-muted">{area.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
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
        </div>
      </section>

      <section aria-labelledby="questions" className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <h2 id="questions" className="font-serif text-4xl font-bold sm:text-5xl">
              Common questions
            </h2>
            <div className="mt-10">
              <FaqList items={localFaqs} />
            </div>
            <p className="mt-6 text-sm text-fg-muted">
              More answers on the{" "}
              <Link href="/faq" className="tap underline hover:text-fg">
                FAQ page
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <MakeYours second={{ href: "/work", text: "See Our Work" }} />
    </>
  );
}
