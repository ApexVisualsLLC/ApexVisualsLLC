import type { FaqItem } from "@/lib/seo";
import { flightFaqs, pricingFaqs, deliverableFaqs, generalFaqs } from "@/lib/faqs";

/* Content for the individual service pages under /services/[slug]. Each page targets what
   people actually search ("real estate drone photography Provo", "construction progress
   photos Utah County"...) and answers it plainly. Prices must match /services. */

export type ServicePackage = {
  name: string;
  price: string;
  /* Numeric starting price for schema.org; null when quoted per project. */
  priceValue: number | null;
  items: string[];
};

export type ServiceContent = {
  slug: string;
  /* Short name for links and the footer. */
  name: string;
  serviceType: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: { src: string; alt: string };
  whoFor: string[];
  included: string[];
  packages: ServicePackage[];
  process: { title: string; text: string }[];
  faqs: FaqItem[];
  related: string[];
};

export const services: ServiceContent[] = [
  {
    slug: "real-estate-drone-photography",
    name: "Real Estate Drone Photography",
    serviceType: "Real estate aerial photography",
    title: "Real Estate Drone Photography in Provo & Utah County | Apex Visuals",
    description:
      "Aerial listing photos from $175 and photo + video bundles for $300, delivered in 5-7 business days. FAA Part 107 certified drone pilot serving Provo, Orem, Lehi and Utah County.",
    eyebrow: "Real Estate",
    h1: "Real Estate Drone Photography in Utah County",
    intro:
      "Aerial photos show buyers what ground photos can't: the lot lines, the view, the neighborhood and how close the home sits to the mountains, the lake or the nearest school. Apex Visuals flies listings across Provo, Orem, Lehi and the rest of Utah County, with clear package prices and delivery in days, not weeks.",
    heroImage: {
      src: "/hero-timp-sunset.jpg",
      alt: "Elevated view over a neighborhood toward the mountains at sunset, photographed by Apex Visuals",
    },
    whoFor: [
      "Listing agents and brokerages in Utah County",
      "Homes with acreage, views, large lots or standout outdoor spaces",
      "Land and lot listings where boundaries and access matter",
      "New construction and builder spec homes",
    ],
    included: [
      "Up to 15 edited aerial photos per listing",
      "Angles chosen for the property: front elevation, overhead, neighborhood context and views",
      "Color correction and editing on every photo",
      "Full usage rights for your listing and marketing",
      "Airspace checked and FAA authorization requested where needed",
    ],
    packages: [
      {
        name: "Aerial Photos",
        price: "From $175",
        priceValue: 175,
        items: ["Up to 15 edited aerial photos", "Delivered within 5 business days"],
      },
      {
        name: "Photos + Aerial Video Bundle",
        price: "$300",
        priceValue: 300,
        items: [
          "Up to 15 edited aerial photos",
          "One edited 30-second aerial highlight video",
          "One location, one visit, up to one hour on-site",
          "One format: horizontal or vertical, your choice",
          "One round of minor video revisions",
          "Delivered within 7 business days",
        ],
      },
      {
        name: "Custom",
        price: "Quoted per project",
        priceValue: null,
        items: ["Large estates, ranches and multi-parcel land", "Twilight, FPV and ground video add-ons"],
      },
    ],
    process: [
      { title: "Send the address", text: "Tell us the property, listing date and any must-have shots. We check the airspace before quoting." },
      { title: "We fly", text: "One visit, up to an hour on-site for the standard packages. Weather that isn't safe to fly is rescheduled free." },
      { title: "Preview and pay", text: "You review watermarked previews, pay the balance, and full-resolution files unlock right away." },
    ],
    faqs: [pricingFaqs[0], deliverableFaqs[0], flightFaqs[1], flightFaqs[5], deliverableFaqs[2]],
    related: ["construction-progress", "fpv-fly-throughs"],
  },
  {
    slug: "construction-progress",
    name: "Construction Progress Photos & Video",
    serviceType: "Construction progress drone photography",
    title: "Construction Progress Drone Photos & Video in Utah County | Apex Visuals",
    description:
      "Recurring drone flyovers for home builders, developers and general contractors in Utah County: progress photos from the same angles every visit and marketing-ready highlight reels.",
    eyebrow: "Construction",
    h1: "Construction Progress Drone Photos & Video",
    intro:
      "Utah County is building fast: Saratoga Springs and Eagle Mountain were Utah's two fastest-growing cities over 20,000 people in 2024-25. Apex Visuals documents projects from the air on a set schedule, so builders and developers get consistent progress photos for owners and lenders, and marketing content their sales teams can post while homes are still going up.",
    heroImage: {
      src: "/jellystone/aerial-waterpark-topdown.jpg",
      alt: "Top-down drone photo of a finished property, laid out like a site plan, photographed by Apex Visuals",
    },
    whoFor: [
      "Home builders selling new communities in Lehi, Saratoga Springs, Eagle Mountain and Vineyard",
      "Developers and owners who want monthly visual updates",
      "General contractors documenting milestones",
      "Marketing teams that need fresh construction content for social media",
    ],
    included: [
      "Flights on a weekly, biweekly or monthly schedule",
      "The same angles and heights every visit, so progress is easy to compare",
      "Edited progress photos delivered after every visit",
      "Optional monthly highlight reel built from the same visits",
      "Files organized by date for easy sharing with owners and lenders",
    ],
    packages: [
      {
        name: "Single Milestone Shoot",
        price: "Quoted per project",
        priceValue: null,
        items: ["One visit at a milestone such as groundbreaking, framing or completion", "Edited photos, optional short video"],
      },
      {
        name: "Monthly Progress Plan",
        price: "Quoted per project",
        priceValue: null,
        items: ["Recurring visits on your schedule", "Consistent angles for side-by-side comparison", "Edited stills after every visit"],
      },
      {
        name: "Progress + Marketing Reel",
        price: "Quoted per project",
        priceValue: null,
        items: ["Everything in the monthly plan", "A monthly cinematic highlight reel for sales and social media"],
      },
    ],
    process: [
      { title: "Walk the plan", text: "Share the site address, the build timeline and who the content is for. We map out angles and a visit schedule." },
      { title: "Repeat flights", text: "Each visit is flown from the same positions so every set of photos lines up with the last." },
      { title: "Deliver every visit", text: "Edited stills arrive after each flight, and the monthly reel arrives at the end of the month." },
    ],
    faqs: [
      {
        question: "How often should construction progress be photographed?",
        answer:
          "Monthly works for most residential projects. Fast-moving or high-visibility projects often use biweekly or weekly visits, especially when the photos are also used for marketing.",
      },
      {
        question: "Do you shoot from the same angles every visit?",
        answer:
          "Yes. Positions and heights are recorded on the first visit and repeated, so progress photos can be compared side by side over the life of the project.",
      },
      {
        question: "Do you provide survey or mapping data?",
        answer:
          "No. Apex Visuals focuses on marketing-grade photos and video. Projects that need survey-grade mapping, measurements or 3D models should use a mapping specialist.",
      },
      flightFaqs[1],
    ],
    related: ["real-estate-drone-photography", "brand-films"],
  },
  {
    slug: "fpv-fly-throughs",
    name: "FPV Drone Fly-Throughs",
    serviceType: "FPV drone video",
    title: "FPV Drone Fly-Through Video in Utah County | Apex Visuals",
    description:
      "One-take FPV drone fly-throughs of homes, resorts, venues and businesses in Provo and Utah County. Glide from outside, through the front door and through the space in one continuous shot.",
    eyebrow: "FPV",
    h1: "FPV Drone Fly-Through Video",
    intro:
      "An FPV fly-through starts outside, sweeps through the front door and carries the viewer through a home, venue or business in one continuous shot. It is the closest thing to walking someone through in person, and it stops people mid-scroll on Instagram and TikTok.",
    heroImage: {
      src: "/desert-road.jpg",
      alt: "Drone photo looking straight down at a car on a dirt road through the desert",
    },
    whoFor: [
      "Luxury and unique listings that deserve more than a slideshow",
      "Resorts, campgrounds and event venues",
      "Gyms, restaurants, shops and offices showing off their space",
      "Brands that want a one-take social video",
    ],
    included: [
      "Shot planning: the route through the space, start and end points",
      "Flown with small, ducted drones designed for indoor and close-quarters flying",
      "An edited fly-through with music, horizontal or vertical",
      "Optional pairing with regular aerial photos or a brand film",
    ],
    packages: [
      {
        name: "FPV Fly-Through",
        price: "Quoted per project",
        priceValue: null,
        items: ["One continuous route through your property or space", "Edited video, horizontal or vertical"],
      },
      {
        name: "FPV + Aerial Photos",
        price: "Quoted per project",
        priceValue: null,
        items: ["FPV fly-through plus edited aerial photos from the same visit"],
      },
    ],
    process: [
      { title: "Plan the route", text: "We walk the space with you (or by video call) and plan a route that shows it off." },
      { title: "Clear and fly", text: "The space is cleared of people and pets, then the route is flown several times to get the cleanest take." },
      { title: "Edit and deliver", text: "The best take is edited with music and delivered in the format you need." },
    ],
    faqs: [
      deliverableFaqs[3],
      {
        question: "Is an indoor FPV flight safe for my home or business?",
        answer:
          "FPV fly-throughs use small, lightweight drones with guards around the propellers, flown along a planned route through a cleared space. Fragile items near the route are moved beforehand.",
      },
      flightFaqs[5],
    ],
    related: ["real-estate-drone-photography", "social-media-content"],
  },
  {
    slug: "brand-films",
    name: "Cinematic Brand Films",
    serviceType: "Cinematic brand video production",
    title: "Cinematic Brand Video Production in Provo, Utah | Apex Visuals",
    description:
      "Cinematic brand videos combining drone and ground footage, from $400. Filmed and edited by a Part 107 certified pilot in Provo for businesses across Utah County.",
    eyebrow: "Brand Films",
    h1: "Cinematic Brand Films for Utah Businesses",
    intro:
      "A brand film tells people what it feels like to be your customer. Apex Visuals combines drone footage with ground footage shot on a Sony A7 IV, then edits and color grades it into a short film for your website, ads and social channels.",
    heroImage: {
      src: "/hero-timp-fence.jpg",
      alt: "Mountain framed by tall grass and a wooden fence, photographed by Apex Visuals",
    },
    whoFor: [
      "Local businesses launching a new website or campaign",
      "Resorts, campgrounds and attractions selling an experience",
      "Lehi and Silicon Slopes companies that need a polished company video",
      "Anyone who wants aerial and ground footage in one produced piece",
    ],
    included: [
      "Pre-production call to plan the story and shot list",
      "Drone and ground footage in one shoot",
      "Editing, color grading and music",
      "Horizontal or vertical delivery; extra formats quoted on request",
    ],
    packages: [
      {
        name: "Essential",
        price: "From $400",
        priceValue: 400,
        items: ["Up to 2 hours of shooting", "Drone and ground footage", "60-90 second edited video with music", "Delivered within 7 business days"],
      },
      {
        name: "Premium",
        price: "From $650",
        priceValue: 650,
        items: ["Up to 4 hours of shooting", "Full cinematic production with drone and Sony A7 IV", "2-3 minute produced video, color graded", "Delivered within 7 business days"],
      },
      {
        name: "Custom",
        price: "Quoted per project",
        priceValue: null,
        items: ["Multi-day shoots, events and commercial productions"],
      },
    ],
    process: [
      { title: "Plan the story", text: "We talk through your audience, where the video will live and the shots that matter." },
      { title: "Shoot", text: "Aerial and ground footage are captured in one coordinated shoot." },
      { title: "Edit and grade", text: "The film is cut, color graded and set to music, then delivered in the formats you need." },
    ],
    faqs: [generalFaqs[1], generalFaqs[3], deliverableFaqs[1]],
    related: ["social-media-content", "resorts-and-campgrounds"],
  },
  {
    slug: "social-media-content",
    name: "Social Media Video Content",
    serviceType: "Short-form social media video production",
    title: "Social Media Video Content for Utah County Businesses | Apex Visuals",
    description:
      "Monthly short-form video for Instagram Reels, TikTok and YouTube Shorts, from $350 per month. Filmed and edited in Provo for businesses across Utah County.",
    eyebrow: "Social Media",
    h1: "Monthly Social Media Video for Local Businesses",
    intro:
      "Posting consistently is what grows a business account, and it is the part most owners don't have time for. Apex Visuals shoots once or twice a month and delivers a batch of edited, ready-to-post vertical videos for Reels, TikTok and Shorts.",
    heroImage: {
      src: "/about-hero-arch.jpg",
      alt: "Person standing on top of a small rock arch at sunset, photographed by Apex Visuals",
    },
    whoFor: [
      "Restaurants, salons, barbershops, gyms and shops",
      "Resorts and attractions that need fresh seasonal content",
      "Businesses that want to post consistently without filming themselves",
    ],
    included: [
      "Monthly content planning",
      "One or two shoots per month",
      "Edited vertical videos, ready to post",
      "Aerial shots included where they help",
    ],
    packages: [
      {
        name: "Starter Retainer",
        price: "From $350/month",
        priceValue: 350,
        items: ["One shoot per month", "4-6 edited short-form videos"],
      },
      {
        name: "Growth Retainer",
        price: "From $550/month",
        priceValue: 550,
        items: ["Two shoots per month", "8-12 edited short-form videos plus photo stills", "Caption and hashtag strategy"],
      },
      {
        name: "Custom",
        price: "Quoted per project",
        priceValue: null,
        items: ["Higher volume, multiple platforms or a specific campaign"],
      },
    ],
    process: [
      { title: "Plan the month", text: "We agree on the videos for the month around your offers, events and season." },
      { title: "Shoot", text: "One or two efficient shoots capture everything for the month." },
      { title: "Deliver ready to post", text: "Edited vertical videos arrive ready to schedule." },
    ],
    faqs: [generalFaqs[6], deliverableFaqs[1], generalFaqs[3]],
    related: ["brand-films", "fpv-fly-throughs"],
  },
  {
    slug: "resorts-and-campgrounds",
    name: "Resort & Campground Photo and Video",
    serviceType: "Resort and campground aerial photography and video",
    title: "Resort & Campground Drone Photography and Video in Utah | Apex Visuals",
    description:
      "Aerial photos, guest-experience imagery and promotional video for resorts, campgrounds, RV parks and attractions in Utah. See the work Apex Visuals created for Jellystone Zion.",
    eyebrow: "Resorts & Campgrounds",
    h1: "Resort & Campground Photography and Video",
    intro:
      "Guests book a stay when they can picture themselves there. Apex Visuals created aerial photography, guest-experience photos and promotional video for Jellystone Zion and drone content for Glampers RV, both in St. George, and brings the same approach to resorts, campgrounds, RV parks and attractions across Utah.",
    heroImage: {
      src: "/jellystone/aerial-lazy-river.jpg",
      alt: "Aerial photo of the lazy river and slide tower at Jellystone Zion, photographed by Apex Visuals",
    },
    whoFor: [
      "Campgrounds, RV parks and glamping resorts",
      "Water parks, attractions and event venues",
      "Hotels and vacation rentals with standout grounds",
    ],
    included: [
      "Aerial photos of the property and amenities",
      "Ground-level photos of guests and activities",
      "Promotional and social media videos",
      "Content planned around your booking season",
    ],
    packages: [
      {
        name: "Aerial + Ground Photo Day",
        price: "Quoted per project",
        priceValue: null,
        items: ["Aerial and ground photography of the property and amenities"],
      },
      {
        name: "Promotional Video",
        price: "From $400",
        priceValue: 400,
        items: ["Drone and ground footage edited into a promotional video"],
      },
      {
        name: "Season Content Plan",
        price: "From $350/month",
        priceValue: 350,
        items: ["Recurring shoots and social videos through your busy season"],
      },
    ],
    process: [
      { title: "Plan around the season", text: "We plan shoots for the amenities, events and light that sell your stay." },
      { title: "Capture", text: "Aerial and ground coverage, timed for golden hour and busy guest moments." },
      { title: "Deliver for every channel", text: "Photos for your website and listings, videos for TVs, ads and social." },
    ],
    faqs: [generalFaqs[0], generalFaqs[3], generalFaqs[2]],
    related: ["brand-films", "social-media-content"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
