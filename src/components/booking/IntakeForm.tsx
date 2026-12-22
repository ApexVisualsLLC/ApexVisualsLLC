"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { createBooking, type IntakeFormState } from "@/app/book/actions";
import { PROJECT_TYPES, type ProjectType } from "@/lib/booking/project-types";

const labels = Object.fromEntries(PROJECT_TYPES.map((type) => [type.value, type.label])) as Record<ProjectType, string>;

const pictures: { value: ProjectType; note: string; src: string; position?: string }[] = [
  { value: "brand", note: "From $400", src: "/gallery/race-car.jpg", position: "object-[60%_50%]" },
  { value: "resort", note: "Photos, video or both", src: "/gallery/slides-golden.jpg", position: "object-[70%_50%]" },
  { value: "social", note: "Ready to post", src: "/gallery/hammock-lake.jpg", position: "object-left" },
  { value: "aerial", note: "From $175", src: "/gallery/ridge-clouds.jpg" },
];

/* No photos of these jobs yet, so they stay plain rather than borrow a picture. */
const plain: ProjectType[] = ["real-estate", "construction", "other"];

/* The set-price packages fit these two; everything else is quoted. */
const priced: ProjectType[] = ["aerial", "real-estate"];

const packages = [
  { value: "20-photos", label: "Photos", note: "$175, up to 15 edited" },
  { value: "photo-video-bundle", label: "Photos and video", note: "$300, one visit" },
  { value: "other", label: "Not sure yet", note: "We'll help you pick" },
];

const placeholders: Partial<Record<ProjectType, string>> = {
  brand: "What does your business do, and where would you like the video to be seen?",
  resort: "Where is it, and what do you most want guests to see?",
  social: "What are you posting about, and about how many videos do you need?",
  "real-estate": "The address, and when the listing goes live.",
  construction: "Where is the site, and how often do you need updates?",
};

const choice =
  "cursor-pointer rounded-xl border border-border px-5 py-4 transition-colors hover:border-fg/40 has-checked:border-fg has-checked:bg-fg has-checked:text-bg has-focus-visible:ring-2 has-focus-visible:ring-fg";

const initialState: IntakeFormState = {};

export default function IntakeForm() {
  const [state, formAction, isPending] = useActionState(createBooking, initialState);
  const [type, setType] = useState<ProjectType>();
  const [pkg, setPkg] = useState("other");
  const hasPackages = type !== undefined && priced.includes(type);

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
      <input type="hidden" name="package" value={hasPackages ? pkg : "other"} />

      <fieldset>
        <legend className="sr-only">What do you want filmed?</legend>
        <div className="grid grid-cols-2 gap-3">
          {pictures.map((item) => (
            <label
              key={item.value}
              className="group relative flex aspect-square cursor-pointer items-end overflow-hidden rounded-2xl ring-inset has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-fg sm:aspect-video"
            >
              {radio(item.value)}
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 470px, (min-width: 640px) 50vw, 90vw"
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
                <span className="block font-serif text-lg font-bold leading-tight sm:text-3xl">{labels[item.value]}</span>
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
            </label>
          ))}
        </div>
      </fieldset>

      {hasPackages && (
        <fieldset>
          <legend className="font-serif text-2xl font-bold">Photos, or photos and video?</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {packages.map((item) => (
              <label key={item.value} className={choice}>
                <input
                  type="radio"
                  name="packageChoice"
                  value={item.value}
                  checked={pkg === item.value}
                  onChange={() => setPkg(item.value)}
                  className="sr-only"
                />
                <span className="block font-semibold">{item.label}</span>
                <span className="mt-0.5 block text-sm opacity-75">{item.note}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <h2 className="pt-6 font-serif text-2xl font-bold sm:text-3xl">Tell Us About It</h2>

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

      <label className="block">
        <span className="text-sm font-medium text-fg-muted">Project Details *</span>
        <textarea
          required
          name="projectDetails"
          rows={5}
          placeholder={
            (type && placeholders[type]) ??
            "Location, what you need captured, and anything else that helps us plan the shoot."
          }
          className="mt-2 w-full rounded-lg border border-border bg-transparent px-4 py-3 text-sm text-fg outline-none placeholder:text-fg-faint/60 focus:border-fg/50"
        />
      </label>

      {state.error && <p className="text-sm text-fg">{state.error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-fg px-8 py-3.5 text-sm font-semibold tracking-wide text-bg transition-opacity hover:opacity-85 disabled:opacity-50 sm:w-auto"
      >
        {isPending ? "Submitting…" : "Continue to Scheduling"}
      </button>
    </form>
  );
}
