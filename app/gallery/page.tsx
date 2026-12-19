import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import { galleryImages, img } from "@/lib/media";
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
      <section className="sec-tight">
        <div className="wrap">
          <Gallery images={galleryImages()} />
        </div>
      </section>
    </>
  );
}
