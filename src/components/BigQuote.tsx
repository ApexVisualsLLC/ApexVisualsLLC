import Stars from "@/components/Stars";
import type { Testimonial } from "@/lib/testimonials";

/** One client quote, large and centered. */
export default function BigQuote({ quote, name, role, stars }: Testimonial) {
  return (
    <figure className="mx-auto max-w-4xl text-center">
      {stars && <Stars className="mb-7 justify-center text-2xl" />}
      <blockquote className="text-balance font-serif text-2xl leading-snug sm:text-4xl sm:leading-snug">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-8">
        <span className="block font-medium">{name}</span>
        <span className="text-sm text-fg-muted">{role}</span>
      </figcaption>
    </figure>
  );
}
