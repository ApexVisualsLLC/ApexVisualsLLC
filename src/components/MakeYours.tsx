import Link from "next/link";
import FilmEnding from "@/components/FilmEnding";
import Magnetic from "@/components/Magnetic";
import Reveal from "@/components/Reveal";

/* The big film ending shared by every page that finishes by asking for the project. */
export default function MakeYours({
  text = "Tell us what you have in mind, and we'll send a quote made for it.",
  second = { href: "/services", text: "View Services & Pricing" },
}: {
  text?: string;
  second?: { href: string; text: string };
}) {
  return (
    <FilmEnding
      src="/videos/work-ending.mp4"
      phoneSrc="/videos/work-ending-phone.mp4"
      poster="/gallery/work-ending.jpg"
    >
      <Reveal>
        <h2 id="ending" className="text-balance font-serif text-5xl font-bold leading-[1.05] sm:text-7xl">
          Now let&apos;s make yours.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-fg/85">{text}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Magnetic>
            <Link
              href="/book"
              className="inline-block rounded-full bg-fg px-10 py-4 text-base font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
            >
              Start a Project
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href={second.href}
              className="inline-block rounded-full border border-fg/50 bg-black/30 px-10 py-4 text-base font-semibold tracking-wide transition-colors hover:border-fg hover:bg-fg hover:text-bg"
            >
              {second.text}
            </Link>
          </Magnetic>
        </div>
        <p className="mt-7 text-sm text-fg/75">Photos starting at $175. Videos starting at $300.</p>
      </Reveal>
    </FilmEnding>
  );
}
