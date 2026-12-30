import Stars from "@/components/Stars";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL, testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  return (
    <>
    {/* The rating belongs to the Google listing only. The quotes that did not come with stars must not show any. */}
    <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="tap mb-8 inline-flex items-center gap-3 hover:text-fg">
      <Stars className="text-2xl" />
      <span className="text-fg-muted underline underline-offset-4">{GOOGLE_RATING} on Google</span>
    </a>
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <figure key={i} className={`flex flex-col rounded-2xl border border-border p-8 ${i === 0 ? "md:col-span-3 md:p-10" : ""}`}>
          <span aria-hidden="true" className="h-9 font-serif text-4xl leading-none text-fg-faint">&ldquo;</span>
          <blockquote className={`mt-2 flex-1 text-base leading-relaxed ${i === 0 ? "text-fg md:text-xl md:leading-relaxed" : "text-fg-muted"}`}>
            {t.quote}
          </blockquote>
          <figcaption className="mt-6 border-t border-border pt-4 text-sm">
            <span className="block font-medium text-fg">{t.name}</span>
            <span className="text-fg-faint">{t.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
    </>
  );
}
