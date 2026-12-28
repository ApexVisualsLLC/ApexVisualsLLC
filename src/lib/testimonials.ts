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
  /* From a text message. Russell asked for the business only, never the sender's name. */
  {
    quote:
      "I love the video you guys made. … I think it's absolutely perfect. Thank you for doing it.",
    name: "West Desert Karting",
    role: "Kart track, Utah",
  },
];

/* The one quote shown large on the Work page. Point this at a Google review when one comes in. */
export const featuredTestimonial = testimonials[0];

/* The short one beside the Start a Project form, since it fits any kind of project. */
export const shortTestimonial = testimonials[2];
