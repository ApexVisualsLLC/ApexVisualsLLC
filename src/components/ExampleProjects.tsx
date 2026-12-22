import Link from "next/link";
import Reveal from "@/components/Reveal";

/* Prices here must match src/lib/services.ts. */
const examples = [
  {
    title: "A home going on the market",
    price: "From $175",
    text: "Up to 15 edited aerial photos, delivered in 5 business days. Add a 30-second aerial video and the bundle is $300.",
    href: "/services/real-estate-drone-photography",
    link: "Real estate packages",
  },
  {
    title: "A business that needs a video",
    price: "From $400",
    text: "Up to 2 hours of shooting with drone and ground footage, edited into a 60-90 second video with music.",
    href: "/services/brand-films",
    link: "Business video packages",
  },
  {
    title: "A campground before its busy season",
    price: "From $400",
    text: "Drone and ground footage edited into a promotional video. Photo days are quoted by property size.",
    href: "/services/resorts-and-campgrounds",
    link: "Resort and campground services",
  },
];

export default function ExampleProjects() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {examples.map((example, i) => (
        <Reveal key={example.title} delay={i * 100}>
          <div className="flex h-full flex-col rounded-2xl border border-border p-8">
            <h3 className="font-serif text-xl font-bold">{example.title}</h3>
            <p className="mt-2 text-lg font-semibold text-fg">{example.price}</p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-fg-muted">{example.text}</p>
            <Link href={example.href} className="mt-6 text-sm font-medium text-fg hover:text-fg-muted">
              {example.link} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
