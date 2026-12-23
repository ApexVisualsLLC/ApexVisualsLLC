import type { Metadata } from "next";
import { site, absoluteUrl } from "@/lib/site";

/* Builds a page's metadata in one go. Next.js merges metadata from the layout and the page
   shallowly, so a page that sets `openGraph` without images loses the shared share image,
   and a page that sets nothing inherits the home page's canonical and social titles. This
   helper sets every field per page so each one shares and indexes as itself. */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const businessId = `${site.url}/#business`;
export const personId = `${site.url}/#russell-bowden`;

/* The business itself, as schema.org data. Rendered once in the root layout; other pages
   point at it by @id instead of repeating it. */
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId,
    name: site.name,
    alternateName: site.shortName,
    description:
      "Aerial photographer and videographer in Provo, Utah, founded by FAA Part 107 certified drone pilot Russell Bowden. Drone and ground photography and video for real estate, construction, resorts and local businesses in Provo, Utah County and places within about an hour. Photos start at $175 and videos start at $300.",
    url: site.url,
    logo: absoluteUrl("/logo-full-white.png"),
    image: [absoluteUrl("/hero-timp-sunset.jpg"), absoluteUrl("/logo-full-white.png")],
    telephone: site.phone,
    email: site.email,
    priceRange: site.priceRange,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Utah County, Utah" },
      ...[...site.serviceArea, ...site.nearbyArea].map((name) => ({ "@type": "City", name: `${name}, Utah` })),
    ],
    founder: { "@id": personId },
    sameAs: [...site.sameAs],
    knowsAbout: [
      "Drone photography",
      "Aerial photography",
      "Business videography",
      "Resort and campground photography",
      "Aerial videography",
      "Real estate photography",
      "Construction progress documentation",
      "Cinematic brand video",
      "Short-form social media video",
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: site.credential,
      recognizedBy: { "@type": "GovernmentOrganization", name: "Federal Aviation Administration" },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Drone photography and video services",
      itemListElement: [
        offer("Real estate aerial photography", 175, "/services/real-estate-drone-photography"),
        offer("Aerial photos + video bundle", 300, "/services/real-estate-drone-photography"),
        offer("Cinematic brand video", 400, "/services/brand-films"),
        offer("Social media video", 300, "/services/social-media-content"),
        offer("Construction progress photos and video", null, "/services/construction-progress"),
        offer("Resort and campground photo and video", 400, "/services/resorts-and-campgrounds"),
      ],
    },
  };
}

function offer(name: string, price: number | null, path: string) {
  return {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, url: absoluteUrl(path) },
    ...(price === null
      ? {}
      : {
          priceSpecification: {
            "@type": "PriceSpecification",
            price,
            priceCurrency: "USD",
            minPrice: price,
          },
        }),
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: site.founder,
    jobTitle: "Drone photographer and videographer",
    worksFor: { "@id": businessId },
    url: absoluteUrl("/about"),
    image: absoluteUrl("/about-portrait-golden-hour.jpg"),
    homeLocation: { "@type": "Place", name: "Provo, Utah" },
    affiliation: { "@type": "CollegeOrUniversity", name: "Brigham Young University" },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: site.credential,
    },
    sameAs: [site.instagram.url],
  };
}

export type FaqItem = { question: string; answer: string };

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  offers,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers: { name: string; price: number | null; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: { "@id": businessId },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Utah County, Utah" },
      ...site.serviceArea.map((city) => ({ "@type": "City", name: `${city}, Utah` })),
    ],
    offers: offers.map((o) => ({
      "@type": "Offer",
      name: o.name,
      description: o.description,
      url: absoluteUrl(path),
      ...(o.price === null
        ? {}
        : {
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              price: o.price,
              minPrice: o.price,
              priceCurrency: "USD",
            },
          }),
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": businessId },
    inLanguage: "en-US",
  };
}
