import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import MakeYours from "@/components/MakeYours";
import Reveal from "@/components/Reveal";
import { posts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Drone Photography Guides for Utah County | Apex Visuals Blog",
  description:
    "Guides on drone photography pricing, airspace rules in Provo and construction progress photos for Utah County homeowners, agents, builders and businesses.",
  path: "/blog",
});

export default function BlogIndex() {
  return (
    <>
    <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-28">
      <Reveal>
        <Eyebrow>Guides</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">Drone Photography Guides</h1>
        <p className="mt-4 max-w-2xl text-fg-muted">
          Straight answers about hiring a drone photographer in Provo and Utah County.
        </p>
      </Reveal>
      <ul className="mt-12 space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="block rounded-2xl border border-border p-8 transition-colors hover:border-fg/30"
            >
              <h2 className="font-serif text-2xl font-bold">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{post.description}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.15em] text-fg-faint">
                {post.readMinutes} min read
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>

      <MakeYours />
    </>
  );
}
