import type { FaqItem } from "@/lib/seo";

/* Every FAQ on the site lives here so the visible answers and the FAQPage schema always
   match. Keep answers factual: Google and AI assistants quote them directly. */

export const generalFaqs: FaqItem[] = [
  {
    question: "What areas do you serve?",
    answer:
      "Apex Visuals is based in Provo and serves all of Utah County, including Orem, Lehi, American Fork, Pleasant Grove, Lindon, Vineyard, Springville, Spanish Fork, Mapleton, Salem, Saratoga Springs and Eagle Mountain. Larger projects elsewhere in Utah are welcome; mention your location when you reach out.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Aerial photography is typically delivered within 5 business days; the Photos + Aerial Video Bundle and cinematic video within 7. Rush delivery may be available within 48 hours for an additional 50%, confirmed before booking.",
  },
  {
    question: "What happens if weather delays my shoot?",
    answer:
      "Safety comes first. If wind, rain or visibility make flying unsafe, the shoot is rescheduled at no additional charge.",
  },
  {
    question: "Who owns the final footage?",
    answer:
      "You receive full usage rights to your delivered content for your own marketing and promotional use. Apex Visuals may feature select projects in its own portfolio, website and social media.",
  },
  {
    question: "Is the \"starting at\" price what I'll actually pay?",
    answer:
      "Listed prices are starting points for typical project scope. Once you describe your project, you get a clear, no-obligation quote before you commit to anything.",
  },
  {
    question: "Is there a minimum project fee?",
    answer:
      "Yes, every project has a $175 minimum. Even a small shoot involves travel, flight time, licensed piloting, professional drone and camera equipment, and editing.",
  },
  {
    question: "Do you offer monthly retainers?",
    answer:
      "Yes. Monthly content partnerships start at $350 per month for one shoot and 4-6 short-form videos, and $550 per month for two shoots and 8-12 videos plus photo stills.",
  },
  {
    question: "How do I book and pay?",
    answer:
      "Request a project through the online booking form. Once the project is accepted and priced, a 50% deposit locks in the shoot date. The remaining 50% is due when your watermarked preview gallery is ready, and full-quality files unlock as soon as it is paid.",
  },
];

export const pricingFaqs: FaqItem[] = [
  {
    question: "How much does real estate drone photography cost in Utah County?",
    answer:
      "At Apex Visuals, aerial listing photos start at $175 for up to 15 edited aerial photos, and the Photos + Aerial Video Bundle is $300 for up to 15 photos plus a 30-second aerial video. Larger properties, multiple locations and custom coverage are quoted individually.",
  },
  {
    question: "Do you charge by the hour or by the project?",
    answer:
      "By the project. Packages cover a set scope, such as one location, one visit and a set number of edited photos or video length, so you know the price before the shoot.",
  },
  {
    question: "Is there a travel fee?",
    answer:
      "For projects farther from Provo, any travel cost is included in your quote, so you see the full price before you book.",
  },
  {
    question: "Do you offer discounts for repeat or monthly work?",
    answer:
      "Ongoing work for brokerages, builders and businesses can be set up as a monthly plan. Ask for a recurring quote and describe how often you need shoots.",
  },
];

export const flightFaqs: FaqItem[] = [
  {
    question: "Are you FAA Part 107 certified?",
    answer:
      "Yes. Russell Bowden, the founder of Apex Visuals, holds an FAA Part 107 Remote Pilot Certificate, which is required to fly drones for commercial work in the United States.",
  },
  {
    question: "Can you fly near Provo Airport?",
    answer:
      "Often, yes. Provo Airport is surrounded by Class D controlled airspace, so flights there need FAA authorization. Most requests are approved quickly through the FAA's LAANC system; some locations need a longer request submitted in advance. Share your address and Apex Visuals checks the airspace before quoting.",
  },
  {
    question: "Can you film near LaVell Edwards Stadium on a BYU game day?",
    answer:
      "No. The FAA restricts drone flights within 3 nautical miles of large stadiums, up to 3,000 feet, from one hour before to one hour after NCAA Division I football games. Shoots near the stadium are scheduled for non-game days.",
  },
  {
    question: "Can you fly in Utah state parks?",
    answer:
      "Only with written permission from the park manager, as Utah state park rules require. Apex Visuals can request that permission as part of your project when it is possible.",
  },
  {
    question: "How high can you fly?",
    answer:
      "Commercial drone flights are generally limited to 400 feet above ground level. That is more than enough for property, construction and landscape work; most real estate shots are taken between 50 and 300 feet.",
  },
  {
    question: "Do I need to be there during the shoot?",
    answer:
      "Not usually. For exterior aerials you only need to confirm access and any gate codes. For interior or FPV fly-throughs, someone needs to let the crew in and make sure the space is clear of people and pets.",
  },
];

export const deliverableFaqs: FaqItem[] = [
  {
    question: "Are the photos MLS-ready?",
    answer:
      "Yes. Real estate photos are delivered edited, color corrected and in high resolution, ready for MLS listings, Zillow and your own marketing.",
  },
  {
    question: "Do I get vertical video for Reels and TikTok?",
    answer:
      "Yes. Every video project lets you choose horizontal or vertical delivery. Monthly social media content is delivered vertical and ready to post.",
  },
  {
    question: "Can a builder or stager use my listing photos?",
    answer:
      "Usage rights cover your own marketing. If another party, such as the builder or stager, wants to use the photos, ask first and Apex Visuals will set up their use.",
  },
  {
    question: "What is an FPV fly-through?",
    answer:
      "FPV (first-person view) drones are small, agile drones flown with goggles. They can glide through doorways, down hallways and around a property in one continuous shot, which a standard camera drone cannot do.",
  },
];

export const allFaqs: FaqItem[] = [
  ...generalFaqs,
  ...pricingFaqs,
  ...flightFaqs,
  ...deliverableFaqs,
];
