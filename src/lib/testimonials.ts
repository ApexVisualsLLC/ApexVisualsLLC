export type Testimonial = {
  quote: string;
  name: string;
  /* What they do, or where the review came from, e.g. "Google review". */
  role: string;
};

/* REPLACE: add more testimonials as Russell collects them — currently 2 of a planned 3+ */
/* Quotes stay word for word. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Russell's aerial footage of our water park and campgrounds is some of the best marketing content we've ever had — guests see it and want to book a stay before they've even finished watching.",
    name: "Scott Nelson",
    role: "Owner, Jellystone Zion Park",
  },
  {
    quote:
      "From the campsites to the sunset views, Russell's drone work captures exactly what makes staying with us special. It's become a go-to for our marketing.",
    name: "Glampers RV",
    role: "RV & Glamping Resort",
  },
];

/* The one quote shown large on the Work page. Point this at a Google review when one comes in. */
export const featuredTestimonial = testimonials[0];
