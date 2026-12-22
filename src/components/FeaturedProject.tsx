import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";

const PHOTO_GRADE = "[filter:sepia(0.2)_contrast(1.05)_saturate(1.05)]";

const abilities = [
  {
    title: "Show the whole property",
    body: "Aerial photos and video that make the size, layout and setting clear in seconds.",
  },
  {
    title: "Show what it feels like",
    body: "Ground photos and video of real people enjoying your place, event or service.",
  },
  {
    title: "Give you videos that sell",
    body: "Finished promotional videos for your website, screens and ads, not raw footage.",
  },
  {
    title: "Keep your social pages active",
    body: "Vertical clips, edited and ready to post on Reels, TikTok and Shorts.",
  },
];

function Still({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${PHOTO_GRADE} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={90} className="object-cover" />
    </div>
  );
}

export default function FeaturedProject() {
  return (
    <div>
      <Reveal>
        <Eyebrow>What We Can Do</Eyebrow>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
          Make People Want to Be There
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-14">
        <Reveal>
          <ul className="space-y-6">
            {abilities.map((item) => (
              <li key={item.title}>
                <p className="font-medium text-fg">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-fg-muted">{item.body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/work"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-fg-muted"
          >
            See examples of our work <span aria-hidden="true">&rarr;</span>
          </Link>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid grid-cols-2 gap-3">
            <Still
              src="/jellystone/aerial-waterpark-topdown.jpg"
              alt="Top-down aerial of a Utah resort water park, with the lazy river, pools and slides laid out like a site plan"
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="col-span-2 aspect-video"
            />
            <Still
              src="/jellystone/ground-crowd-golden-hour.jpg"
              alt="Guests gathered at a resort pool deck at golden hour"
              sizes="(min-width: 1024px) 27vw, 50vw"
              className="aspect-[4/3]"
            />
            <Still
              src="/jellystone/aerial-lazy-river.jpg"
              alt="Aerial view of a lazy river and slide tower under a summer sky"
              sizes="(min-width: 1024px) 27vw, 50vw"
              className="aspect-[4/3]"
            />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
