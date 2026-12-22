import Link from "next/link";
import Reveal from "@/components/Reveal";

/* Prices here must match src/lib/services.ts. */
const examples = [
  { title: "Real estate photos", price: "$175", text: "Up to 15 edited aerials", href: "/services/real-estate-drone-photography" },
  { title: "A business video", price: "$400", text: "Up to 2 hours of filming, edited with music", href: "/services/brand-films" },
  { title: "A resort or campground video", price: "$400", text: "Drone and ground footage", href: "/services/resorts-and-campgrounds" },
];

export default function ExampleProjects() {
  return (
    <div className="border-b border-border">
      {examples.map((example, i) => (
        <Reveal key={example.title} delay={i * 80}>
          <Link
            href={example.href}
            className="group grid items-center gap-x-10 gap-y-2 border-t border-border py-8 transition-opacity hover:opacity-80 md:grid-cols-[16rem_1fr_auto]"
          >
            <span className="font-serif text-5xl font-bold sm:text-6xl">
              <span className="mr-2 align-middle font-sans text-sm font-medium text-fg-muted">Starting at</span>
              {example.price}
            </span>
            <span>
              <span className="block font-serif text-2xl font-bold">{example.title}</span>
              <span className="mt-1 block text-fg-muted">{example.text}</span>
            </span>
            <span className="text-sm font-medium">
              See packages <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
