import type { FaqItem } from "@/lib/seo";

/* Expandable FAQ list. Answers stay in the HTML (inside <details>) so search engines and
   AI tools can read them even when collapsed. */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border">
      {items.map((faq) => (
        <details key={faq.question} className="group px-6 py-5 open:pb-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-fg marker:content-none">
            <h3 className="text-base font-medium">{faq.question}</h3>
            <span
              aria-hidden="true"
              className="shrink-0 text-xl text-fg-faint transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
