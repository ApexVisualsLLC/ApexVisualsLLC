import { pageMetadata } from "@/lib/seo";
import IntakeForm from "@/components/booking/IntakeForm";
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
    <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24">
      <Reveal>
        <Eyebrow>Start a Project</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">Tell Us What You Need</h1>
        <p className="mt-4 max-w-2xl text-fg-muted sm:text-lg">
          Every project is different, so we plan each one around what you&apos;re looking for.
          Describe yours and we&apos;ll send a quote made for it, before you commit to anything.
        </p>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-10">
          <IntakeForm />
        </div>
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
  );
}
