import Reveal from "@/components/Reveal";

const points = [
  { title: "Yours to use", text: "Full rights for your own marketing. We may also show it in our portfolio." },
  { title: "All in one place", text: "We plan, fly, film and edit your project from start to finish." },
  { title: "A clear quote", text: "You know the price before you commit to anything." },
  { title: "Weather-safe", text: "If it isn’t safe to fly, we move the day at no extra charge." },
];

export default function WhyApexVisuals() {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {points.map((point, i) => (
        <Reveal key={point.title} delay={i * 80}>
          <h3 className="font-serif text-2xl font-bold">{point.title}</h3>
          <p className="mt-2 leading-relaxed text-fg-muted">{point.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
