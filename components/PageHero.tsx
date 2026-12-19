import type { Img } from "@/lib/media";
import Pic from "./Pic";

export default function PageHero({ eyebrow, title, lead, image, video, plain }: { eyebrow: string; title: string; lead?: string; image?: Img | null; video?: { src: string; poster?: string } | null; plain?: boolean }) {
  return (
    <section className={`phero${plain ? " plain" : ""}`}>
      {!plain && (
        <div className="phero-bg" aria-hidden="true">
          {video ? <video src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="metadata" /> : <Pic i={image ?? null} full eager />}
        </div>
      )}
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="h-xl">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
