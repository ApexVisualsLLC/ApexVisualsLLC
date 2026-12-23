import { absoluteUrl, site } from "@/lib/site";
import { businessId } from "@/lib/seo";

/* Titles and upload times as shown on YouTube. Add an entry when a video is added to the
   work gallery; leave out anything that can't be read from the video itself. */
const videos: { id: string; name: string; uploaded: string; place: string }[] = [
  { id: "OIJLkrlNbNk", name: "Jellystone Zion Camp-Resort — Park Highlight Video", uploaded: "2026-08-31T15:27:22-07:00", place: "Hurricane, Utah" },
  { id: "jWHG1yUGaK4", name: "Jellystone Zion — Friday Night Party Video", uploaded: "2026-08-31T15:26:07-07:00", place: "Hurricane, Utah" },
  { id: "IWPkTmCEmZE", name: "Jellystone Zion Racing Water Slides — 360 Aerial Video", uploaded: "2026-08-31T15:28:44-07:00", place: "Hurricane, Utah" },
  { id: "-TgBc5kIQK8", name: "Jellystone Zion Water Slide — 360° Tiny Planet Video", uploaded: "2026-08-31T15:13:40-07:00", place: "Hurricane, Utah" },
  { id: "zgsXgRL6i6w", name: "Desert Run", uploaded: "2026-08-31T19:13:15-07:00", place: "Southern Utah" },
  { id: "zar_fTE1TUs", name: "Peace", uploaded: "2026-08-31T19:01:43-07:00", place: "Utah" },
  { id: "xKVCmB_V0qY", name: "Nothing With You", uploaded: "2026-08-31T19:09:51-07:00", place: "Utah" },
  { id: "qeaulLbKas4", name: "Maui Landscape", uploaded: "2026-08-31T19:17:36-07:00", place: "Maui, Hawaii" },
];

/* Finished films that live on this site instead of YouTube. uploaded is the day each went live. */
export const hostedFilms = [
  {
    name: "West Desert Karting",
    description: "Orientation video for new drivers at West Desert Karting in Utah, filmed from the air and the ground by Apex Visuals.",
    src: "/videos/films/west-desert.mp4",
    poster: "/work-posters/west-desert.jpg",
    uploaded: "2026-12-22T17:10:00-07:00",
  },
  {
    name: "Golden Hour Karts",
    description: "Short cinematic edit of go-karts racing at golden hour at West Desert Karting in Utah, filmed by Apex Visuals.",
    src: "/videos/films/golden-hour-karts.mp4",
    poster: "/work-posters/golden-hour-karts.jpg",
    uploaded: "2026-12-22T17:25:00-07:00",
  },
  {
    name: "Mountain Hike",
    description: "Cinematic video of a mountain hike in Utah, filmed by Apex Visuals.",
    src: "/videos/films/mountain-hike.mp4",
    poster: "/work-posters/mountain-hike.jpg",
    uploaded: "2026-12-22T17:10:00-07:00",
  },
];

export function videoListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Apex Visuals video portfolio",
    url: `${site.url}/work`,
    itemListElement: [
      ...videos.map((v) => ({
        name: v.name,
        description: `${v.name}, filmed in ${v.place} by Apex Visuals.`,
        thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
        uploadDate: v.uploaded,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
      })),
      ...hostedFilms.map((film) => ({
        name: film.name,
        description: film.description,
        thumbnailUrl: [absoluteUrl(film.poster)],
        uploadDate: film.uploaded,
        contentUrl: absoluteUrl(film.src),
      })),
    ].map((video, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "VideoObject", ...video, creator: { "@id": businessId } },
    })),
  };
}
