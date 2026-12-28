/* One place for the business details that appear on many pages and in structured data.
   Change the phone, email or social links here and every page, the footer and the
   schema.org data pick it up. Keep these identical to the Google Business Profile, Yelp,
   Bing, Apple and every other listing: AI tools and Google cross-check them. */

export const site = {
  name: "Apex Visuals LLC",
  shortName: "Apex Visuals",
  url: "https://apexvisualsutah.com",
  founder: "Russell Bowden",
  /* REPLACE with a local 801/385 number (e.g. Google Voice) once it exists. */
  phone: "+1-808-866-4664",
  phoneDisplay: "(808) 866-4664",
  /* Shown in small text right after the number wherever the number appears. */
  phoneNote: "(Personal number)",
  /* REPLACE with an @apexvisualsutah.com address once it exists. */
  email: "apexvisualsutah@gmail.com",
  city: "Provo",
  region: "UT",
  regionName: "Utah",
  geo: { latitude: 40.2338, longitude: -111.6585 },
  instagram: {
    /* REPLACE with a dedicated Apex Visuals Instagram once it exists. */
    handle: "@russ_filmz",
    url: "https://www.instagram.com/russ_filmz/",
  },
  /* Every public profile of the business. Add Google Business Profile, Yelp, Facebook,
     LinkedIn, YouTube and directory listings here as they go live. */
  sameAs: [
    "https://www.youtube.com/@ApexVisualsUtah",
    "https://www.instagram.com/russ_filmz/",
  ],
  youtube: { handle: "@ApexVisualsUtah", url: "https://www.youtube.com/@ApexVisualsUtah" },
  /* Cities named in the service area. Keep this within a realistic drive of Provo. */
  serviceArea: [
    "Provo",
    "Orem",
    "Lehi",
    "American Fork",
    "Pleasant Grove",
    "Lindon",
    "Vineyard",
    "Springville",
    "Spanish Fork",
    "Saratoga Springs",
    "Eagle Mountain",
    "Mapleton",
    "Salem",
  ],
  /* Not in Utah County, but within about an hour of Provo. Farther out is for large projects only. */
  nearbyArea: ["Salt Lake City", "Draper", "Sandy", "Park City", "Heber City"],
  priceRange: "$175-$650",
  credential: "FAA Part 107 Remote Pilot Certificate",
} as const;

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
