"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { createBooking, type IntakeFormState } from "@/app/book/actions";
import { startTestimonial as testimonial } from "@/lib/testimonials";
import { FORMATS, PROJECT_TYPES, type ProjectType } from "@/lib/booking/project-types";

const labels = Object.fromEntries(PROJECT_TYPES.map((type) => [type.value, type.label])) as Record<ProjectType, string>;

const pictures: { value: ProjectType; note: string; src: string; position?: string }[] = [
  { value: "brand", note: "Starting at $400", src: "/gallery/kart-driver.jpg", position: "object-[50%_25%]" },
  { value: "resort", note: "Starting at $175", src: "/gallery/slides-golden.jpg", position: "object-[70%_50%]" },
  { value: "social", note: "Starting at $300", src: "/gallery/slides-racing.jpg" },
  { value: "aerial", note: "Starting at $175", src: "/gallery/ridge-clouds.jpg" },
];

/* No photos of these jobs yet, so they stay plain rather than borrow a picture. */
const plain: ProjectType[] = ["real-estate", "construction", "other"];

/* Lowest price for each choice: photos start at $175 and anything with video at $300, except where
   the Services page starts higher. The full price only comes with the quote. */
const startingAt = (type: ProjectType, format: string) => {
  if (format === "Not sure yet") return "We'll help you pick";
  if (format === "Photos") return "Starting at $175";
  return type === "resort" ? "Starting at $400" : "Starting at $300";
};

/* Brand films and social media videos are always video, so only the rest are asked. */
const alwaysVideo: ProjectType[] = ["brand", "social"];

const placeholders: Partial<Record<ProjectType, string>> = {
  brand: "What does your business do, and where would you like the video to be seen?",
  resort: "What do you most want guests to see?",
  social: "What are you posting about, and about how many videos do you need?",
  "real-estate": "What makes the place stand out, and what do you need the photos or video for?",
  construction: "What are you building, and how often do you need updates?",
};

const choice =
  "cursor-pointer rounded-xl border border-border px-5 py-4 transition-colors hover:border-fg/40 has-checked:border-fg has-checked:bg-fg has-checked:text-bg has-focus-visible:ring-2 has-focus-visible:ring-fg";

const initialState: IntakeFormState = {};

export default function IntakeForm() {
  const [state, formAction, isPending] = useActionState(createBooking, initialState);
  const [type, setType] = useState<ProjectType>();
  const [format, setFormat] = useState<string>("Not sure yet");

  const radio = (value: ProjectType) => (
    <input
      type="radio"
      name="projectType"
      value={value}
      required
      checked={type === value}
      onChange={() => setType(value)}
      className="sr-only"
    />
  );

  return (
    <form action={formAction} className="space-y-6">
      {/* Every project is quoted after it is described, so none is stored as a set-price package. */}
      <input type="hidden" name="package" value="other" />

      <fieldset>
        <legend className="sr-only">What do you want filmed?</legend>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {pictures.map((item) => (
            <label
              key={item.value}
              className="group relative flex aspect-square cursor-pointer items-end overflow-hidden rounded-2xl ring-inset has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-fg sm:aspect-video lg:aspect-[4/5]"
            >
              {radio(item.value)}
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 90vw"
                className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none ${item.position ?? ""}`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <span className="absolute inset-0 rounded-2xl border-4 border-transparent group-has-checked:border-fg" />
              <span className="absolute right-4 top-4 hidden h-9 w-9 items-center justify-center rounded-full bg-fg text-bg group-has-checked:flex">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="relative p-4 sm:p-6">
                <span className="block font-serif text-lg font-bold leading-tight sm:text-3xl lg:text-2xl">{labels[item.value]}</span>
                <span className="mt-1 block text-xs text-fg/85 sm:text-base">{item.note}</span>
              </span>
            </label>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {plain.map((value) => (
            <label key={value} className={`${choice} font-medium`}>
              {radio(value)}
              {labels[value]}
              <span className="mt-0.5 block text-sm font-normal opacity-75">Starting at $175</span>
            </label>
          ))}
        </div>
      </fieldset>

      {type && !alwaysVideo.includes(type) && (
        <fieldset>
          <legend className="font-serif text-2xl font-bold">Photos, video or both?</legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FORMATS.map((item) => (
              <label key={item} className={choice}>
                <input
                  type="radio"
                  name="format"
                  value={item}
                  checked={format === item}
                  onChange={() => setFormat(item)}
                  className="sr-only"
                />
                <span className="block font-semibold">{item}</span>
                <span className="mt-0.5 block text-sm opacity-75">{startingAt(type, item)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-10 pt-6 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
      <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold sm:text-3xl">What Are You Looking For?</h2>

      <label className="block">
        <span className="text-sm font-medium text-fg-muted">Describe your project *</span>
        <textarea
          required
          name="projectDetails"
          rows={5}
          placeholder={
            (type && placeholders[type]) ??
            "What you want captured, and what you want it to do for you."
          }
          className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none placeholder:text-fg-faint/60 focus:border-fg/50"
        />
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-fg-muted">Where is it? (optional)</span>
          <input name="where" type="text" maxLength={200} placeholder="City or address" className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none placeholder:text-fg-faint/60 focus:border-fg/50" />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-fg-muted">When do you need it? (optional)</span>
          <input name="when" type="text" maxLength={200} placeholder="A date or a rough idea" className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none placeholder:text-fg-faint/60 focus:border-fg/50" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-fg-muted">Name *</span>
          <input
            required
            name="clientName"
            type="text"
            autoComplete="name"
            className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none focus:border-fg/50"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-fg-muted">Email *</span>
          <input
            required
            name="clientEmail"
            type="email"
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none focus:border-fg/50"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-fg-muted">Phone (optional)</span>
        <input
          name="clientPhone"
          type="tel"
          autoComplete="tel"
          className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none focus:border-fg/50"
        />
      </label>

      {state.error && <p className="text-sm text-fg">{state.error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85 disabled:opacity-50 sm:w-auto"
      >
        {isPending ? "Sending…" : "Send My Project"}
      </button>
      <p className="text-sm text-fg-muted">
        We&apos;ll reply within 24 hours with your quote. Nothing is charged until you&apos;ve seen it.
      </p>
      </div>

      <figure className="border-t border-border pt-8 lg:self-center lg:border-l lg:border-t-0 lg:py-4 lg:pl-10">
        <blockquote className="text-balance font-serif text-2xl leading-snug">&ldquo;{testimonial.quote}&rdquo;</blockquote>
        <figcaption className="mt-5">
          <span className="block font-medium">{testimonial.name}</span>
          <span className="text-sm text-fg-muted">{testimonial.role}</span>
        </figcaption>
      </figure>
      </div>
    </form>
  );
}
