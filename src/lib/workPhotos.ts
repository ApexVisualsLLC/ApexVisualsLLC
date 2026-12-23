import type { ReelPhoto } from "@/components/PhotoReel";

const W = "/gallery/work/";

/* Finished photos in their original color, strongest first. Every photo is shown in the same 3:2
   horizontal frame, so crop a tall photo from its original before adding it.
   Strip location data from a photo before adding it here. */
export const workPhotos: ReelPhoto[] = [
  { src: `${W}karts-corner.jpg`, alt: "Go-karts racing through a corner beside a barrier wall at West Desert Karting in Utah." },
  { src: "/gallery/slides-golden.jpg", alt: "Water slides at Jellystone Zion in golden evening light, seen from a drone.", position: "60% 50%" },
  { src: `${W}ridge-over-lake.jpg`, alt: "Person standing on a rocky ridge above a mountain lake in fall colors." },
  { src: `${W}race-car-black.jpg`, alt: "Black race car parked in the sun at a Utah race track." },
  { src: `${W}teton-truck.jpg`, alt: "Red pickup truck pulled over in golden grass below the Teton mountains." },
  { src: `${W}water-park-overhead.jpg`, alt: "Straight-down drone photo of the pools and slides at the Jellystone Zion water park." },
  { src: `${W}karts-dusk.jpg`, alt: "Two go-karts racing side by side at dusk at West Desert Karting." },
  { src: `${W}snow-sunset.jpg`, alt: "Three people standing in the snow as the sun sets behind a hill." },
  { src: `${W}track-building.jpg`, alt: "West Desert race control building with the track and mountains behind it, seen from a drone." },
  { src: `${W}desert-butte.jpg`, alt: "Low sun across the ridges of a desert butte, photographed from a drone." },
  { src: "/gallery/hammock-lake.jpg", alt: "Person relaxing in a hammock above a mountain lake." },
  { src: `${W}valley-sunset-wide.jpg`, alt: "Pink sunset over a mountain valley, photographed from a drone." },
  { src: `${W}badlands-wide.jpg`, alt: "Desert badlands photographed from high above." },
  { src: `${W}teton-glow.jpg`, alt: "First light turning the Teton peaks pink." },
];
