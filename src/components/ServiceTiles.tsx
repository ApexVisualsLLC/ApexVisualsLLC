import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

type Tile = { title: string; body: string; href: string; src: string; wide?: boolean; position?: string; shade?: string; bodyWidth?: string };

const tiles: Tile[] = [
  {
    title: "Brand films",
    body: "Show people what it feels like to be your customer.",
    href: "/services/brand-films",
    src: "/gallery/race-car.jpg",
    wide: true,
  },
  {
    title: "Social media videos",
    body: "Vertical clips, edited and ready to post.",
    href: "/services/social-media-content",
    src: "/gallery/hammock-lake.jpg",
    position: "object-left md:object-center",
    shade: "bg-gradient-to-tr from-black/80 via-black/15 to-transparent",
    bodyWidth: "max-w-[13rem]",
  },
  {
    title: "Resorts and campgrounds",
    body: "Make guests picture their stay before they book it.",
    href: "/services/resorts-and-campgrounds",
    src: "/gallery/slides-golden.jpg",
    position: "object-[70%_50%] md:object-center",
  },
];

/* Services without their own photos yet: plain rows, so no borrowed picture stands in for a job. */
const rows = [
  {
    title: "Real estate aerials",
    body: "Listing photos from $175, photos and video from $300.",
    href: "/services/real-estate-drone-photography",
  },
  {
    title: "Construction progress",
    body: "The whole site from above, visit after visit.",
    href: "/services/construction-progress",
  },
];

/* Services as film frames: the first runs the full width, the rest sit two by two. */
export default function ServiceTiles() {
  return (
    <>
    <div className="grid gap-2 md:grid-cols-2 md:gap-3">
      {tiles.map((tile, i) => (
        <Reveal key={tile.title} delay={(i % 2) * 80} className={tile.wide ? "md:col-span-2" : ""}>
          <Link
            href={tile.href}
            className={`group relative flex items-end overflow-hidden ${
              tile.wide ? "aspect-[4/3] md:aspect-[2.39/1]" : "aspect-[4/3] md:aspect-video"
            }`}
          >
            <Image
              src={tile.src}
              alt=""
              fill
              quality={90}
              sizes={tile.wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
              className={`object-cover ${tile.wide ? "object-[60%_50%] md:object-[50%_40%]" : (tile.position ?? "")} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
            />
            <span
              className={`absolute inset-0 ${
                tile.shade ??
                `bg-gradient-to-t from-black/80 via-black/20 to-transparent ${
                  tile.wide ? "md:bg-gradient-to-tr md:from-black/75 md:via-black/10" : ""
                }`
              }`}
            />
            <span className="relative block p-6 md:p-10">
              <span className="block font-serif text-3xl font-bold sm:text-4xl">{tile.title}</span>
              <span className={`mt-2 block text-fg/85 ${tile.bodyWidth ?? "max-w-md"}`}>{tile.body}</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
    <ul className="mx-auto max-w-7xl px-6 md:px-10">
      {rows.map((row) => (
        <li key={row.title} className="border-b border-border last:border-b-0">
          <Link
            href={row.href}
            className="group flex flex-col gap-2 py-8 md:flex-row md:items-baseline md:justify-between md:gap-10"
          >
            <span className="font-serif text-2xl font-bold underline-offset-8 group-hover:underline sm:text-3xl">
              {row.title}
            </span>
            <span className="text-fg/75">{row.body}</span>
          </Link>
        </li>
      ))}
    </ul>
    </>
  );
}
