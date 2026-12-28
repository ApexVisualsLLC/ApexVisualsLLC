/* What someone wants filmed, as offered on the Start a Project page. The choice is written at the
   top of the project details, so it needs no change to the stored package list. */
export const PROJECT_TYPES = [
  { value: "brand", label: "Brand film" },
  { value: "resort", label: "Resort or campground" },
  { value: "social", label: "Social media videos" },
  { value: "aerial", label: "Aerial photos or video" },
  { value: "real-estate", label: "Real estate listing" },
  { value: "construction", label: "Construction progress" },
  { value: "other", label: "Something else" },
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number]["value"];

export const FORMATS = ["Photos", "Video", "Both", "Not sure yet"] as const;

export function projectTypeLabel(value: unknown): string | undefined {
  return PROJECT_TYPES.find((type) => type.value === value)?.label;
}

/* Everything the visitor told us as one text, which is what the emails, admin page and calendar
   show. Where and when are optional. */
export function projectSummary(project: { type: string; format?: string; where?: string; when?: string; details: string }) {
  const facts = [
    ["Project", project.type],
    ["Wants", project.format],
    ["Where", project.where],
    ["When", project.when],
  ].filter(([, value]) => value);
  return `${facts.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${project.details}`;
}
