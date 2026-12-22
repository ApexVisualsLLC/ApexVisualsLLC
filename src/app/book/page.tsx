import { pageMetadata } from "@/lib/seo";
import IntakeForm from "@/components/booking/IntakeForm";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Book a Drone Shoot | Apex Visuals",
  description:
    "Book drone photography or video with Apex Visuals: choose a package, share your project details and pick a time.",
  path: "/book",
  noindex: true,
});

export default function BookPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24">
      <Reveal>
        <Eyebrow>Start a Project</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">What Do You Want Filmed?</h1>
        <p className="mt-4 text-fg-muted">
          Tap one, tell us a little about it, then pick a time. We&apos;ll confirm within 24
          hours.
        </p>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-10">
          <IntakeForm />
        </div>
      </Reveal>
    </div>
  );
}
