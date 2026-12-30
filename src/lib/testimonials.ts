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

/* The average shown on that listing. Change it whenever the listing changes. */
export const GOOGLE_RATING = "5.0";

/* Quotes stay word for word. Only add real ones. The first one gets the wide card. */
export const testimonials: Testimonial[] = [
  /* This person left two Google reviews from two accounts. Only one is shown, so they never look like two clients. */
  {
    quote:
      "Being a customer of Apex Visuals has been a great experience. From their quick responses to their amazing footage, the entire experience has been better than what we’ve had with other marketing companies in the past. The videos they have created have received more engagement than any of our other social media posts, including the content we’ve created ourselves. We highly recommend Apex Visuals to anyone looking for great videos and pictures that get results!",
    name: "Glampers Inn / Zion Utah Jellystone Park",
    role: "General Manager, Google review",
    stars: 5,
  },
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

/* Whole sentences from the General Manager's Google review, word for word. */
const manager = testimonials[0];

/* On the social media page, since it is about how the videos performed. */
export const socialTestimonial: Testimonial = {
  ...manager,
  quote:
    "The videos they have created have received more engagement than any of our other social media posts, including the content we’ve created ourselves.",
};

/* Beside the Start a Project form, since it is about what working together is like. */
export const startTestimonial: Testimonial = {
  ...manager,
  quote:
    "From their quick responses to their amazing footage, the entire experience has been better than what we’ve had with other marketing companies in the past.",
};
