import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  return (
    <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
      {testimonials.map((t, i) => (
        <figure key={i} className="flex flex-col rounded-2xl border border-border p-8">
          <span className="font-serif text-4xl leading-none text-fg-faint">&ldquo;</span>
          <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
            {t.quote}
          </blockquote>
          <figcaption className="mt-6 border-t border-border pt-4 text-sm">
            <span className="block font-medium text-fg">{t.name}</span>
            <span className="text-fg-faint">{t.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
