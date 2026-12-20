import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import { galleryImages, img, video } from "@/lib/media";
import Reels from "@/components/Reels";
import { PICKS } from "@/lib/picks";

export const metadata: Metadata = {
  title: "גלריה",
  description: "גלריית תמונות של שלושת הקצבים נתניה: נתחים, שיפודים, המסעדה וחדר ה-VIP.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="גלריה" title="הצצה לשלושת הקצבים" lead="הנתחים, האש, האנשים והאווירה." image={img(PICKS.galleryHero, "")} />
      <section className="sec-tight" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="reels-3">
            <Reels
              videos={["videos/restaurant.mp4", "videos/events/event-3.mp4", "videos/events/event-1.mp4"]
                .map((v) => video(v))
                .filter((v): v is string => !!v)
                .map((src) => ({ src, poster: src.replace(".mp4", ".jpg") }))}
              autoFirst
            />
          </div>
        </div>
      </section>
      <section className="sec-tight">
        <div className="wrap">
          <Gallery images={galleryImages()} />
        </div>
      </section>
    </>
  );
}
