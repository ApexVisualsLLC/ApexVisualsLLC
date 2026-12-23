import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Eyebrow from "@/components/Eyebrow";
import Magnetic from "@/components/Magnetic";
import JsonLd from "@/components/JsonLd";
import { posts, getPost } from "@/lib/posts";
import { pageMetadata, breadcrumbSchema, businessId, personId } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    /* Guide titles are long enough already; the site name would push them past what Google shows. */
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const date = new Date(`${post.published}T12:00:00-07:00`);

  return (
    <article className="mx-auto max-w-3xl px-6 py-20 md:px-10 md:py-28">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: date.toISOString(),
            dateModified: date.toISOString(),
            url: absoluteUrl(path),
            mainEntityOfPage: absoluteUrl(path),
            image: absoluteUrl("/opengraph-image"),
            author: { "@id": personId, "@type": "Person", name: "Russell Bowden" },
            publisher: { "@id": businessId },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/blog" },
            { name: post.title, path },
          ]),
        ]}
      />
      <Link href="/blog" className="text-sm font-medium text-fg-muted hover:text-fg">
        <span aria-hidden="true">&larr;</span> All guides
      </Link>
      <Eyebrow className="mt-8">Guide</Eyebrow>
      <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm text-fg-faint">
        By <Link href="/about" className="underline hover:text-fg">Russell Bowden</Link>, FAA Part 107
        certified drone pilot ·{" "}
        <time dateTime={post.published}>
          {date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </time>{" "}
        · {post.readMinutes} min read
      </p>

      <div className="mt-10 space-y-10">
        {post.sections.map((section, i) => (
          <section key={i}>
            {section.heading && <h2 className="font-serif text-2xl font-bold">{section.heading}</h2>}
            <div className={section.heading ? "mt-4 space-y-4" : "space-y-4"}>
              {section.paragraphs.map((p, j) => (
                <p key={j} className="leading-relaxed text-fg-muted">
                  {p}
                </p>
              ))}
              {section.list && (
                <ul className="space-y-3 text-fg-muted">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-fg-faint" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>

      {post.sources && (
        <section className="mt-12 border-t border-border pt-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-fg-faint">Sources</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {post.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-fg-muted underline hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-14 rounded-2xl border border-border bg-panel p-8 text-center">
        <Magnetic className="inline-block">
          <Link
            href={post.cta.href}
            className="inline-block rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85"
          >
            {post.cta.text}
          </Link>
        </Magnetic>
      </div>
    </article>
  );
}
