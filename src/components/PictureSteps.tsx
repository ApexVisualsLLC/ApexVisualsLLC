import Image from "next/image";
import Reveal from "@/components/Reveal";

const sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw";

const steps = [
  {
    title: "Tell us the idea",
    text: "You get a clear quote first.",
    src: "/steps/host.jpg",
    alt: "Talking through a shot with a host beside a go-kart track",
    position: "object-[50%_35%]",
  },
  {
    title: "We fly and film",
    text: "Drone and cinema cameras.",
    src: "/steps/drone-canyon.jpg",
    alt: "A drone flying above a green mountain canyon",
    position: "object-[50%_30%]",
  },
  {
    title: "We edit and color",
    text: "Color, music and pacing.",
    src: "/steps/laptop.jpg",
    alt: "A film being edited on a laptop above the city lights at sunset",
    position: "object-[50%_60%]",
  },
  {
    title: "You post it",
    text: "Usually within 5-7 business days.",
    src: "/steps/slides.jpg",
    alt: "Two riders racing down water slides at a Utah resort",
    position: "object-[50%_35%]",
  },
];

export default function PictureSteps() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title}>
          <Reveal delay={i * 80}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[3/4]">
              <Image src={step.src} alt={step.alt} fill sizes={sizes} className={`object-cover ${step.position}`} />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.85),rgb(0_0_0/0.5)_22%,transparent_48%)]" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-serif text-2xl font-bold">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-1 text-sm text-fg/85">{step.text}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
