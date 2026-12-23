import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import MakeYours from "@/components/MakeYours";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/FaqList";
import { generalFaqs, pricingFaqs, flightFaqs, deliverableFaqs, allFaqs } from "@/lib/faqs";
import { pageMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Drone Photography FAQ: Prices, Airspace & Delivery | Apex Visuals",
  description:
    "Answers about drone photography in Provo and Utah County: prices, flying near Provo Airport and BYU, weather, delivery times and usage rights.",
  path: "/faq",
});

const groups = [
  { id: "general", title: "Working with Apex Visuals", items: generalFaqs },
  { id: "pricing", title: "Pricing", items: pricingFaqs },
  { id: "flying", title: "Flying, airspace & permits", items: flightFaqs },
  { id: "deliverables", title: "Photos, video & usage", items: deliverableFaqs },
];

export default function FaqPage() {
  return (
    <>
    <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-28">
      <JsonLd
        data={[
          faqSchema(allFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
      <Reveal>
        <Eyebrow>FAQ</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
          Drone Photography &amp; Video Questions, Answered
        </h1>
        <p className="mt-4 max-w-2xl text-fg-muted">
          Everything people ask before booking drone photography or video in Provo and Utah County.
          Don&apos;t see your question?{" "}
          <Link href="/contact" className="underline hover:text-fg">
            Ask us directly
          </Link>
          .
        </p>
      </Reveal>

      {groups.map((group) => (
        <section key={group.id} id={group.id} className="mt-16 scroll-mt-24">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">{group.title}</h2>
          <div className="mt-6">
            <FaqList items={group.items} />
          </div>
        </section>
      ))}
    </div>

      <MakeYours />
    </>
  );
}
