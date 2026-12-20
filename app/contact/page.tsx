import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Visit from "@/components/Visit";
import { img } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";
import { IconPhone, IconWhatsapp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "צור קשר",
  description: "צרו קשר עם שלושת הקצבים נתניה: טלפון 077-5586397, וואטסאפ, הזמנת שולחן באונטופו. ראובן ברקת 16, נתניה.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="צור קשר" title="דברו איתנו" lead="הזמנת שולחן, טייק אווי או כל שאלה. אנחנו כאן." image={img(PICKS.contactHero, "")} video={{ src: "/videos/hero-desktop.mp4", poster: "/videos/hero-desktop.jpg" }} />
      <section className="sec">
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">בדרך הקצרה</span>
            <h2 className="h-md">הזמנות וטייק אווי</h2>
            <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
              <a className="btn btn-solid" href={SITE.reserveUrl} target="_blank" rel="noopener">
                הזמנת שולחן באונטופו
              </a>
              <a className="btn btn-solid" href={SITE.shopUrl} target="_blank" rel="noopener">
                הזמנה אונליין למשלוח ואיסוף
              </a>
              <a className="btn btn-ghost" href={SITE.phoneHref}>
                <IconPhone size={17} /> {SITE.phone}
              </a>
              <a className="btn btn-ghost" href={SITE.whatsappHref} target="_blank" rel="noopener">
                <IconWhatsapp size={18} /> וואטסאפ {SITE.whatsapp}
              </a>
              <a className="btn btn-ghost" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </div>
          </div>
          <div className="rv">
            <LeadForm kind="contact" title="השאירו הודעה" />
          </div>
        </div>
      </section>
      <Visit />
    </>
  );
}
