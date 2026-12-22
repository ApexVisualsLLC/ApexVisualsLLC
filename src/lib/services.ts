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
      "Aerial listing photos from $175 and photo + video bundles from $300, delivered in 5-7 business days. FAA Part 107 certified drone pilot serving Provo, Orem, Lehi and Utah County.",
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
        price: "Starting at $175",
        priceValue: 175,
        items: ["Up to 15 edited aerial photos", "Delivered within 5 business days"],
      },
      {
        name: "Photos + Aerial Video Bundle",
        price: "Starting at $300",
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
        items: ["Large estates, ranches and multi-parcel land", "Twilight and ground video add-ons"],
      },
    ],
    process: [
      { title: "Send the address", text: "Tell us the property, listing date and any must-have shots. We check the airspace before quoting." },
      { title: "We fly", text: "One visit, up to an hour on-site for the standard packages. Weather that isn't safe to fly is rescheduled free." },
      { title: "Preview and pay", text: "You review watermarked previews, pay the balance, and full-resolution files unlock right away." },
    ],
    faqs: [pricingFaqs[0], deliverableFaqs[0], flightFaqs[1], flightFaqs[5], deliverableFaqs[2]],
    related: ["construction-progress", "brand-films"],
  },
  {
    slug: "construction-progress",
    name: "Construction Progress Photos & Video",
    serviceType: "Construction progress drone photography",
    title: "Construction Progress Drone Photos & Video in Utah County | Apex Visuals",
    description:
      "Construction progress drone photos and video for home builders, developers and general contractors in Utah County, with matching angles from one visit to the next.",
    eyebrow: "Construction",
    h1: "Construction Progress Drone Photos & Video",
    intro:
      "Utah County is building fast: Saratoga Springs and Eagle Mountain were Utah's two fastest-growing cities over 20,000 people in 2024-25. Apex Visuals documents projects from the air at the stages you choose, so builders and developers get consistent progress photos for owners and lenders, and marketing content their sales teams can post while homes are still going up.",
    heroImage: {
      src: "/jellystone/aerial-waterpark-topdown.jpg",
      alt: "Top-down drone photo of a finished property, laid out like a site plan, photographed by Apex Visuals",
    },
    whoFor: [
      "Home builders selling new communities in Lehi, Saratoga Springs, Eagle Mountain and Vineyard",
      "Developers and owners who want visual updates as the build moves along",
      "General contractors documenting milestones",
      "Marketing teams that need fresh construction content for social media",
    ],
    included: [
      "Visits booked one at a time, at the stages you want documented",
      "The same angles and heights every visit, so progress is easy to compare",
      "Edited progress photos delivered after every visit",
      "Optional highlight video built from the same visits",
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
        name: "Repeat Visits",
        price: "Quoted per project",
        priceValue: null,
        items: ["Each return visit booked when you need it", "Consistent angles for side-by-side comparison", "Edited stills after every visit"],
      },
      {
        name: "Progress + Highlight Video",
        price: "Quoted per project",
        priceValue: null,
        items: ["Progress photos from your visits", "An edited highlight video for sales and social media"],
      },
    ],
    process: [
      { title: "Walk the plan", text: "Share the site address, the build timeline and who the content is for. We map out the angles and the first visit." },
      { title: "Repeat flights", text: "Each visit is flown from the same positions so every set of photos lines up with the last." },
      { title: "Deliver every visit", text: "Edited stills arrive after each flight. A highlight video can be added once there is enough footage." },
    ],
    faqs: [
      {
        question: "How often should construction progress be photographed?",
        answer:
          "It depends on the build. Many projects are photographed at milestones such as groundbreaking, framing and completion, with extra visits when things move fast. Each visit is booked separately, so you only pay for the ones you need.",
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
    slug: "brand-films",
    name: "Cinematic Brand Films",
    serviceType: "Cinematic brand video production",
    title: "Business Videographer in Provo, Utah: Brand Films & Video | Apex Visuals",
    description:
      "Provo videographer for Utah County businesses. Brand films, promotional videos and orientation videos with drone and ground footage, from $400, filmed and edited by one person.",
    eyebrow: "Brand Films",
    h1: "Business Videographer in Provo & Utah County",
    intro:
      "Apex Visuals films and edits videos for businesses in Provo, Orem, Lehi and across Utah County. A brand film tells people what it feels like to be your customer: drone footage and ground footage shot on a Sony A7 IV, edited and color graded into a short film for your website, ads and social channels.",
    heroImage: {
      src: "/hero-timp-fence.jpg",
      alt: "Mountain framed by tall grass and a wooden fence, photographed by Apex Visuals",
    },
    whoFor: [
      "Local businesses launching a new website or campaign",
      "Resorts, campgrounds and attractions selling an experience",
      "Lehi and Silicon Slopes companies that need a polished company video",
      "Businesses that repeat the same safety talk, welcome or training every day",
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
        price: "Starting at $400",
        priceValue: 400,
        items: ["Up to 2 hours of shooting", "Drone and ground footage", "60-90 second edited video with music", "Delivered within 7 business days"],
      },
      {
        name: "Premium",
        price: "Starting at $650",
        priceValue: 650,
        items: ["Up to 4 hours of shooting", "Full cinematic production with drone and Sony A7 IV", "2-3 minute produced video, color graded", "Delivered within 7 business days"],
      },
      {
        name: "Custom",
        price: "Quoted per project",
        priceValue: null,
        items: ["Multi-day shoots, events and commercial productions", "Orientation, safety and training videos"],
      },
    ],
    process: [
      { title: "Plan the story", text: "We talk through your audience, where the video will live and the shots that matter." },
      { title: "Shoot", text: "Aerial and ground footage are captured in one coordinated shoot." },
      { title: "Edit and grade", text: "The film is cut, color graded and set to music, then delivered in the formats you need." },
    ],
    faqs: [generalFaqs[7], generalFaqs[1], generalFaqs[3], deliverableFaqs[1]],
    related: ["social-media-content", "resorts-and-campgrounds"],
  },
  {
    slug: "social-media-content",
    name: "Social Media Video Content",
    serviceType: "Short-form social media video production",
    title: "Social Media Video Content for Utah County Businesses | Apex Visuals",
    description:
      "Short-form vertical video for Instagram Reels, TikTok and YouTube Shorts, quoted per project. Filmed and edited in Provo for businesses across Utah County.",
    eyebrow: "Social Media",
    h1: "Social Media Video for Local Businesses",
    intro:
      "Good short-form video takes time most owners don't have. Apex Visuals films your business and delivers edited, ready-to-post vertical videos for Reels, TikTok and Shorts. Each project is quoted on its own, with no monthly commitment.",
    heroImage: {
      src: "/about-hero-arch.jpg",
      alt: "Person standing on top of a small rock arch at sunset, photographed by Apex Visuals",
    },
    whoFor: [
      "Restaurants, salons, barbershops, gyms and shops",
      "Resorts and attractions that need fresh seasonal content",
      "Businesses that want ready-to-post videos without filming themselves",
    ],
    included: [
      "A shot plan agreed before the shoot",
      "Filming at your location",
      "Edited vertical videos, ready to post",
      "Aerial shots included where they help",
    ],
    packages: [
      {
        name: "Social Video Shoot",
        price: "Quoted per project",
        priceValue: null,
        items: ["One shoot at your location", "Edited vertical videos, ready to post", "Number of videos agreed before you book"],
      },
      {
        name: "Add to Another Shoot",
        price: "Quoted per project",
        priceValue: null,
        items: ["Vertical social clips added to an aerial or brand film shoot"],
      },
    ],
    process: [
      { title: "Plan the videos", text: "We agree on the videos around your offers, events and season." },
      { title: "Shoot", text: "One efficient shoot captures everything on the plan." },
      { title: "Deliver ready to post", text: "Edited vertical videos arrive ready to schedule." },
    ],
    faqs: [generalFaqs[6], deliverableFaqs[1], generalFaqs[3]],
    related: ["brand-films", "resorts-and-campgrounds"],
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
      "Guests book a stay when they can picture themselves there. Apex Visuals created aerial photography, guest-experience photos and promotional video for Jellystone Zion and short social media videos for Glampers RV, and brings the same approach to resorts, campgrounds, RV parks and attractions across Utah.",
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
        price: "Starting at $400",
        priceValue: 400,
        items: ["Drone and ground footage edited into a promotional video"],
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
