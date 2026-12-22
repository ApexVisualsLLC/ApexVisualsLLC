/* Blog posts. Each one answers a question people in Utah County actually search for.
   Facts that come from outside sources are linked in `sources`. */

export type PostSection = { heading?: string; paragraphs: string[]; list?: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  published: string; // YYYY-MM-DD
  readMinutes: number;
  sections: PostSection[];
  sources?: { label: string; url: string }[];
  cta: { text: string; href: string };
};

export const posts: Post[] = [
  {
    slug: "real-estate-drone-photography-cost-utah-county",
    title: "How Much Does Real Estate Drone Photography Cost in Utah County?",
    description:
      "What aerial listing photos and drone video cost in Provo, Orem, Lehi and the rest of Utah County, what changes the price, and what you should get for it.",
    published: "2026-12-19",
    readMinutes: 4,
    sections: [
      {
        paragraphs: [
          "Short answer: at Apex Visuals, aerial listing photos start at $175 for up to 15 edited photos, and the Photos + Aerial Video Bundle is $300 for up to 15 photos plus a 30-second aerial video. Across Utah, real estate media marketplaces list basic drone photo packages starting at roughly $75 to $200, with video costing more.",
          "The number on the price list matters less than what is in the package. Here is what to look at when you compare quotes.",
        ],
      },
      {
        heading: "What changes the price",
        paragraphs: ["Five things move the price of a drone shoot more than anything else:"],
        list: [
          "Number of edited photos. A package of 10 photos and one of 25 are different jobs.",
          "Video. A 30-60 second aerial video adds flight time and editing, so bundles cost more than photos alone.",
          "Property size. Acreage, ranches and multi-parcel land take longer to cover well.",
          "Airspace. Homes near Provo Airport sit in controlled airspace and need FAA authorization before the flight.",
          "Turnaround. Rush delivery usually costs extra. At Apex Visuals, 48-hour rush delivery is an additional 50% when available.",
        ],
      },
      {
        heading: "What you should get for the money",
        paragraphs: [
          "Every commercial drone flight in the United States must be flown by a pilot with an FAA Part 107 certificate. Ask for it. Beyond that, a good package includes edited, color-corrected photos ready for the MLS and Zillow, clear usage rights for your listing, and a free reschedule when weather makes flying unsafe.",
          "Ask how many photos are included, how long delivery takes and whether the price is fixed or \"starting at\". A clear quote before the shoot avoids surprises.",
        ],
      },
      {
        heading: "Is it worth it?",
        paragraphs: [
          "For homes with a view, a large lot, a pool or a location near trails, the lake or the mountains, aerial photos show buyers what ground photos can't. For a $175 starting price, one aerial set can carry the listing photos, social posts and the open house flyer.",
        ],
      },
    ],
    sources: [
      { label: "PropPhoto: Utah drone photographers", url: "https://propphoto.com/real-estate-photographers/drone-video/in/us/utah" },
      { label: "FAA: Part 107 certification", url: "https://www.faa.gov/uas/commercial_operators" },
    ],
    cta: { text: "See real estate drone packages", href: "/services/real-estate-drone-photography" },
  },
  {
    slug: "can-you-fly-a-drone-in-provo",
    title: "Can You Fly a Drone in Provo? Airspace Rules for Property and Business Shoots",
    description:
      "Provo Airport's controlled airspace, LAANC authorization, BYU game-day restrictions and state park rules: what affects drone shoots in Provo and Utah County.",
    published: "2026-12-19",
    readMinutes: 4,
    sections: [
      {
        paragraphs: [
          "Yes, you can fly a drone in Provo, but where and when matters. Parts of the city sit inside controlled airspace around Provo Airport, BYU football games bring temporary flight restrictions, and anyone flying for business needs an FAA Part 107 certificate. Here is how each one affects a shoot.",
        ],
      },
      {
        heading: "Provo Airport and controlled airspace",
        paragraphs: [
          "Provo Airport has a control tower and is surrounded by Class D airspace that reaches about 4 nautical miles from the airport. Flying a drone inside it requires FAA authorization.",
          "Most of the time, that authorization comes through LAANC (the Low Altitude Authorization and Notification Capability), which can approve requests up to set altitude limits in near real time. Flights above those limits need a further coordination request, which can be submitted up to 90 days in advance.",
        ],
      },
      {
        heading: "BYU football game days",
        paragraphs: [
          "The FAA restricts drone flights within 3 nautical miles of stadiums with 30,000 or more seats, up to 3,000 feet, from one hour before to one hour after NCAA Division I football games. LaVell Edwards Stadium qualifies, so shoots nearby are scheduled for other days.",
        ],
      },
      {
        heading: "Utah state parks",
        paragraphs: [
          "Utah's state park rules require written permission from the park manager to fly a drone in a state park. Plan ahead if your shoot is near one.",
        ],
      },
      {
        heading: "Hobby flying vs. hiring a pilot",
        paragraphs: [
          "Recreational pilots follow a separate set of FAA rules. Any flight for business, including listing photos, construction updates or marketing video, falls under Part 107, which requires a certified remote pilot. When you hire a drone photographer, ask to see their certificate.",
        ],
      },
    ],
    sources: [
      { label: "FAA: LAANC", url: "https://www.faa.gov/uas/getting_started/laanc" },
      { label: "FAA: Stadium flight restrictions (PDF)", url: "https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/Sports_TFR-UAS_Handout.pdf" },
      { label: "Utah Admin. Code R651-602-8", url: "https://www.law.cornell.edu/regulations/utah/Utah-Admin-Code-R651-602-8" },
      { label: "Provo Airport (Wikipedia)", url: "https://en.wikipedia.org/wiki/Provo_Airport" },
    ],
    cta: { text: "Read the full drone FAQ", href: "/faq" },
  },
  {
    slug: "construction-progress-drone-photos-utah-county-builders",
    title: "Construction Progress Drone Photos: A Guide for Utah County Builders",
    description:
      "How home builders and developers in Lehi, Saratoga Springs, Eagle Mountain and Vineyard use drone progress photos for owners, lenders and marketing.",
    published: "2026-12-19",
    readMinutes: 4,
    sections: [
      {
        paragraphs: [
          "Utah County is growing quickly. Saratoga Springs and Eagle Mountain were Utah's two fastest-growing cities over 20,000 people in 2024-25, and Lehi has been in the state's top 10 every year this decade. For builders and developers, that means more projects to document and more competition to sell.",
          "Repeat drone flights cover both jobs at once.",
        ],
      },
      {
        heading: "What progress photos are for",
        paragraphs: ["The same set of aerial photos can serve several audiences:"],
        list: [
          "Owners and investors who want to see progress without visiting the site.",
          "Lenders tracking milestones.",
          "Sales teams selling homes before they are finished.",
          "Social media, where a time-lapse of a neighborhood rising out of a field gets attention.",
        ],
      },
      {
        heading: "How often to fly",
        paragraphs: [
          "Monthly visits suit most residential projects. Weekly or biweekly visits make sense when a project moves fast or when the content feeds active marketing. Either way, the key is consistency: flying from the same positions and heights each visit so every set of photos lines up with the last.",
        ],
      },
      {
        heading: "Marketing content vs. survey data",
        paragraphs: [
          "Progress photos and video are visual records and marketing content. They are not survey-grade measurements, stockpile volumes or 3D models, which need a mapping specialist. Be clear about which one you need before you hire.",
        ],
      },
    ],
    sources: [
      { label: "Deseret News: Utah's fastest-growing cities", url: "https://www.deseret.com/utah/2026/05/05/utah-fastest-growing-cities-population-growth/" },
    ],
    cta: { text: "See construction progress packages", href: "/services/construction-progress" },
  },
  {
    slug: "campground-rv-park-drone-video-shot-list-utah",
    title: "Drone Photos and Video for Utah Campgrounds and RV Parks: A Shot List",
    description:
      "What to photograph and film at a campground, RV park or glamping resort, when to shoot it, and the Utah drone rules to check first.",
    published: "2026-12-21",
    readMinutes: 4,
    sections: [
      {
        paragraphs: [
          "The most useful set for a campground is short: one wide aerial that shows the whole property, one straight-down aerial that works as a map, ground photos of each type of site, and a short video of guests using the amenities. Those four cover your website, booking listings and social posts.",
          "This list comes from my work at Jellystone Zion in Hurricane, near St. George, where I spent July and part of August 2026 shooting aerials, events, ground photos and promotional videos.",
        ],
      },
      {
        heading: "The shot list",
        paragraphs: ["If you only have one day, shoot these first:"],
        list: [
          "Wide aerial with the landscape behind it, so guests see where they would wake up.",
          "Top-down aerial of the grounds. It shows how close the sites are to the pool, store and bathrooms.",
          "One clean photo of every site type: tent, RV, cabin and glamping.",
          "The main amenity from the air and from guest height.",
          "An evening moment, such as a fire, a movie night or a pool activity.",
          "Vertical clips of the same moments for Reels, TikTok and Shorts.",
        ],
      },
      {
        heading: "When to shoot",
        paragraphs: [
          "Plan aerials for early morning or the hour before sunset. Midday sun in southern Utah is harsh, and it flattens red rock and water. Wind matters too, so keep a backup day.",
          "Shoot while the park is busy. An empty pool photographs well, but it doesn't show what a stay feels like. Post a notice that filming is happening, and get a parent's permission before featuring any child up close.",
        ],
      },
      {
        heading: "Drone rules to check first",
        paragraphs: [
          "National parks don't allow drones to launch, land or be flown from park land, and that includes Zion. A private campground outside the park can usually be filmed from its own property, once the airspace is checked.",
          "Utah state parks need written permission from the park manager. Any flight that promotes a business also needs a pilot with an FAA Part 107 certificate.",
        ],
      },
      {
        heading: "What it costs",
        paragraphs: [
          "At Apex Visuals, a promotional video for a resort or campground starts at $400. Aerial and ground photo days are quoted by the size of the property. Any travel is included in the quote, so you see the full price before you book.",
        ],
      },
    ],
    sources: [
      { label: "National Park Service: Uncrewed aircraft in the national parks", url: "https://www.nps.gov/articles/uncrewed-aircraft-in-the-national-parks.htm" },
      { label: "Utah Admin. Code R651-602-8", url: "https://www.law.cornell.edu/regulations/utah/Utah-Admin-Code-R651-602-8" },
      { label: "FAA: Part 107 certification", url: "https://www.faa.gov/uas/commercial_operators" },
    ],
    cta: { text: "See resort and campground services", href: "/services/resorts-and-campgrounds" },
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
