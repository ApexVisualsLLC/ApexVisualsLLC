export type Testimonial = {
  quote: string;
  name: string;
  /* What they do, or where the review came from, e.g. "Google review". */
  role: string;
  /* Only for reviews that came with a star rating. */
  stars?: 5;
};

/* The Apex Visuals listing on Google Maps, where the Google reviews can be read. */
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=2119554819494705250";

/* Quotes stay word for word. Only add real ones. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Russell's aerial footage of our water park and campgrounds is some of the best marketing content we've ever had — guests see it and want to book a stay before they've even finished watching.",
    name: "Scott Nelson",
    role: "Owner, Jellystone Zion Park",
  },
  {
    quote:
      "Very professional and works quickly! Russell knows what he’s doing and has lots of experience in drone photography. Definitely a top option!",
    name: "Matthew Ball",
    role: "Google review",
    stars: 5,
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

const from = (name: string) => testimonials.find((t) => t.name === name)!;

/* Shown large on the Work page and the resort page. */
export const featuredTestimonial = from("Scott Nelson");

/* Shown large on the About page, since it is about working with Russell. */
export const googleReview = from("Matthew Ball");

/* The short one beside the Start a Project form, since it fits any kind of project. */
export const shortTestimonial = from("West Desert Karting");
