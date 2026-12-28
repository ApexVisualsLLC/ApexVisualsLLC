import { pageMetadata } from "@/lib/seo";
import IntakeForm from "@/components/booking/IntakeForm";
import FilmHero from "@/components/FilmHero";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Start a Project | Apex Visuals",
  description:
    "Tell Apex Visuals what you want filmed and what you need it to do, and get a quote made for your project.",
  path: "/book",
  noindex: true,
});

export default function BookPage() {
  return (
    <>
      <FilmHero
        src="/videos/start-top.mp4"
        phoneSrc="/videos/start-top-phone.mp4"
        poster="/videos/posters/start-top.jpg"
        alt="A lazy river and water slides under big clouds, filmed from a drone"
        height="min-h-[56svh]"
        shade="bg-[linear-gradient(to_top,var(--color-bg),rgb(0_0_0/0.5)_40%,rgb(0_0_0/0.35)_70%,rgb(0_0_0/0.45))] sm:bg-[linear-gradient(to_top,var(--color-bg),transparent_55%),linear-gradient(to_bottom,rgb(0_0_0/0.45),transparent_30%),linear-gradient(to_right,rgb(0_0_0/0.65),rgb(0_0_0/0.4)_45%,transparent_85%)]"
      >
        <Eyebrow>Start a Project</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-6xl">Tell Us What You Need</h1>
        <p className="mt-4 max-w-2xl text-balance pr-14 text-fg/85 sm:text-lg">
          Every project is different, so we plan each one around what you&apos;re looking for.
          Describe yours and we&apos;ll send a quote made for it, before you commit to anything.
        </p>
      </FilmHero>

    <div className="mx-auto max-w-7xl px-6 pb-16 pt-4 md:px-10 md:pb-24">
      <Reveal>
        <IntakeForm />
      </Reveal>

      <Reveal>
        <section className="mt-16 rounded-2xl border border-border bg-panel p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold">Why Do Projects Start at $175?</h2>
          <p className="mt-3 max-w-3xl text-fg-muted">
            Every project, however small, involves travel, flight time, FAA-licensed piloting,
            professional camera and drone equipment, and editing, so this covers the baseline cost
            of doing it right. Projects with video start at $300. From there, your quote depends on what
            you need.
          </p>
        </section>
      </Reveal>
    </div>
    </>
  );
}
