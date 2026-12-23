import Image from "next/image";
import Reveal from "@/components/Reveal";

const sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw";

const steps = [
  {
    title: "Tell us the idea",
    text: "You get a clear quote first.",
    src: "/about-portrait-canyon.jpg",
    alt: "Russell standing on red rock above a desert canyon at sunset",
    position: "object-[60%_78%]",
  },
  {
    title: "We fly and film",
    text: "Drone and cinema cameras.",
    src: "/steps/fly.jpg",
    alt: "Russell flying a drone in a green valley",
    position: "object-[22%_50%]",
  },
  {
    title: "We edit and color",
    text: "Color, music and pacing.",
    src: "/steps/edit-after.jpg",
    alt: "Finished photo of a mountain lake and peaks in golden light, after color and editing",
    position: "object-[45%_50%]",
  },
  {
    title: "You post it",
    text: "Usually within 5-7 business days.",
    src: "/videos/posters/jellystone-social-06.jpg",
    alt: "Vertical social media video of the racing water slides at a Utah water park",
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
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
