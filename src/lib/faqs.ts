import type { FaqItem } from "@/lib/seo";

/* Every FAQ on the site lives here so the visible answers and the FAQPage schema always
   match. Keep answers factual: Google and AI assistants quote them directly. */

export const generalFaqs: FaqItem[] = [
  {
    question: "What areas do you serve?",
    answer:
      "Apex Visuals is based in Provo and serves all of Utah County, including Orem, Lehi, American Fork, Pleasant Grove, Lindon, Vineyard, Springville, Spanish Fork, Mapleton, Salem, Saratoga Springs and Eagle Mountain. Places within about an hour of Provo, such as Salt Lake City, Park City and Heber City, are welcome too. Farther out in Utah, Apex Visuals takes on large projects. Mention your location when you reach out.",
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
      "Yes, every project has a $175 minimum, and projects with video start at $300. Even a small shoot involves travel, flight time, licensed piloting, professional drone and camera equipment, and editing.",
  },
  {
    question: "How do I book and pay?",
    answer:
      "Request a project through the online booking form. Once the project is accepted and priced, a 50% deposit locks in the shoot date. The remaining 50% is due when your watermarked preview gallery is ready, and full-quality files unlock as soon as it is paid.",
  },
  {
    question: "Do you only do drone work, or ground photography and video too?",
    answer:
      "Both. Apex Visuals shoots aerial photography and video by drone, and ground photography and video on a Sony A7 IV. Many projects combine the two, such as resort promotions and business videos.",
  },
  {
    question: "Who will film and edit my project?",
    answer:
      "Apex Visuals does it all: planning the shoot, flying the drone, filming on the ground and editing the final photos and video. Every project is led by the founder, Russell Bowden, an FAA Part 107 certified drone pilot.",
  },
];

export const pricingFaqs: FaqItem[] = [
  {
    question: "How much does real estate drone photography cost in Utah County?",
    answer:
      "At Apex Visuals, aerial listing photos start at $175 for up to 15 edited aerial photos, and the Photos + Aerial Video Bundle starts at $300 for up to 15 photos plus a 30-second aerial video. Larger properties, multiple locations and custom coverage are quoted individually.",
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
    question: "How much does a videographer cost in Provo?",
    answer:
      "At Apex Visuals, any project with video starts at $300. Social media videos start at $300, and brand films start at $400 for up to 2 hours of filming and a 60-90 second edited video with music. You get a quote for your project before you commit to anything.",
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
      "Commercial drone flights are generally limited to 400 feet above ground level. That is more than enough for property, construction and landscape work.",
  },
  {
    question: "Do I need to be there during the shoot?",
    answer:
      "Not usually. For exterior aerials you only need to confirm access and any gate codes. For interior filming, someone needs to let us in.",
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
      "Yes. Choose horizontal or vertical when you book; packages include one format, and extra formats can be quoted. Social media videos are delivered vertical and ready to post.",
  },
  {
    question: "Can a builder or stager use my listing photos?",
    answer:
      "Usage rights cover your own marketing. If another party, such as the builder or stager, wants to use the photos, ask first and Apex Visuals will set up their use.",
  },
];

export const allFaqs: FaqItem[] = [
  ...generalFaqs,
  ...pricingFaqs,
  ...flightFaqs,
  ...deliverableFaqs,
];
