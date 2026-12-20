import fs from "node:fs";
import path from "node:path";

const PUBLIC = path.join(process.cwd(), "public");

export type Img = { src: string; thumb: string; w: number; h: number; alt: string };

type Manifest = Record<string, { w: number; h: number }>;

function manifest(): Manifest {
  const p = path.join(PUBLIC, "images", "manifest.json");
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

/** Image by base name (e.g. "home-1"), or null when not added yet. */
export function img(name: string, alt: string): Img | null {
  const m = manifest()[name];
  if (!m) return null;
  return { src: `/images/full/${name}.webp`, thumb: `/images/thumb/${name}.webp`, w: m.w, h: m.h, alt };
}

// Same photo as another gallery image (different crop): 10 = 01, 35 = 36, 44 = 43
const DUPLICATES = ["gallery-10", "gallery-35", "gallery-44"];

export function galleryImages(): Img[] {
  const m = manifest();
  return Object.keys(m)
    .filter((k) => k.startsWith("gallery-") && !DUPLICATES.includes(k))
    .sort()
    .map((k) => ({
      src: `/images/full/${k}.webp`,
      thumb: `/images/thumb/${k}.webp`,
      w: m[k].w,
      h: m[k].h,
      alt: "שלושת הקצבים, נתניה",
    }));
}

/** Video by public path, only if the file exists. */
export function video(rel: string): string | null {
  return fs.existsSync(path.join(PUBLIC, rel)) ? "/" + rel.replace(/^\//, "") : null;
}

export const EVENT_VIDEOS = [
  "videos/events/event-1.mp4",
  "videos/events/event-2.mp4",
  "videos/events/event-3.mp4",
  "videos/events/event-4.mp4",
  "videos/events/event-5.mp4",
];

export function eventVideos(): { src: string; poster: string | null }[] {
  return EVENT_VIDEOS.map((v) => video(v))
    .filter((v): v is string => !!v)
    .map((src) => ({ src, poster: fs.existsSync(path.join(PUBLIC, src.replace(".mp4", ".jpg"))) ? src.replace(".mp4", ".jpg") : null }));
}
