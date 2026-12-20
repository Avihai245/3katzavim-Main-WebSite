import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Reels from "@/components/Reels";
import Pic from "@/components/Pic";
import FeatureVideo from "@/components/FeatureVideo";
import { eventVideos, img, video } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "אירועים וחדר VIP",
  description: "אירועים בשלושת הקצבים נתניה: חדר VIP פרטי עד 40 אורחים, ימי הולדת, אירועים משפחתיים וארוחות חברה עם תפריט בשרים כשר.",
  alternates: { canonical: "/events" },
};

const TYPES = [
  { t: "ימי הולדת", d: "חוגגים עם האנשים שאוהבים סביב שולחן עמוס בטוב." },
  { t: "אירועים משפחתיים", d: "בריתות, אירוסין, בר ובת מצווה ומפגשי משפחה." },
  { t: "אירועי חברה", d: "ארוחות צוות, הרמת כוסית וכנסים קטנים." },
  { t: "ארוחות עסקיות", d: "פגישה חשובה בשקט ובפרטיות, עם אוכל שמרשים." },
];

const STEPS = [
  { n: "01", t: "משאירים פרטים", d: "ממלאים את הטופס או מתקשרים, ומספרים לנו על האירוע." },
  { n: "02", t: "בונים תפריט", d: "מתאימים יחד את המנות, הנתחים והכמויות לאורחים שלכם." },
  { n: "03", t: "נהנים", d: "אתם מגיעים ונהנים, ואנחנו דואגים לכל השאר." },
];

const PLACE = ["gallery-09", "gallery-01", "gallery-06", "gallery-13", "gallery-08", "gallery-37", "gallery-12", "gallery-15", "gallery-40", "gallery-11", "gallery-43", "gallery-03", "gallery-44", "gallery-22"];

export default function EventsPage() {
  const main = video("videos/events/main.mp4");
  const reels = eventVideos();
  return (
    <div className="page-events">
      {main ? (
        <section className="ev-hero">
          <div className="phero-bg" aria-hidden="true">
            <Pic i={img(PICKS.eventsHero, "")} full eager />
          </div>
          <div className="wrap ev-hero-in">
            <div className="ev-hero-text">
              <span className="eyebrow">אירועים</span>
              <h1 className="h-xl">כל הטוב הזה, גם באירוע שלכם</h1>
              <p className="lead">חדר VIP פרטי עד 40 אורחים, תפריט בשרים כשר ומותאם, וצוות שמעניק לכם ולאורחים שלכם חוויה קולינרית מושלמת.</p>
              <div className="btns">
                <a className="btn btn-solid" href="#lead">
                  לבדיקת תאריך
                </a>
                <a className="btn btn-ghost" href={SITE.phoneHref}>
                  {SITE.phone}
                </a>
              </div>
            </div>
            <FeatureVideo src={main} poster={main.replace(".mp4", ".jpg")} label="סרטון: איך נראה אירוע בשלושת הקצבים" />
          </div>
        </section>
      ) : (
        <PageHero
          eyebrow="אירועים"
          title="כל הטוב הזה, גם באירוע שלכם"
          lead="חדר VIP פרטי עד 40 אורחים, תפריט בשרים כשר ומותאם, וצוות שמעניק לכם ולאורחים שלכם חוויה קולינרית מושלמת."
          image={img(PICKS.eventsHero, "")}
        />
      )}

      <section className="sec">
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">חדר ה-VIP</span>
            <h2 className="h-lg">פרטיות מלאה, אירוח בלי פשרות</h2>
            <p className="lead">
              מסעדת שלושת הקצבים ערוכה לארח אתכם בכל אירוע חגיגי. בחדר ה-VIP תיהנו מאוכל נפלא בפרטיות עם כל מי שאתם אוהבים, באירועים של עד 40
              משתתפים. הצוות שלנו ישמח לעמוד לרשותכם ולהעניק לכם ולאורחים חוויה נעימה וטעימה במיוחד.
            </p>
            <div className="btns">
              <a className="btn btn-solid" href="#lead">
                לבדיקת תאריך
              </a>
              <a className="btn btn-ghost" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
            </div>
          </div>
          <div className="split-media rv">
            <Pic i={img(PICKS.vip, "חדר ה-VIP בשלושת הקצבים")} />
          </div>
        </div>
      </section>

      <section className="sec-tight">
        <div className="wrap">
          <div className="rv" style={{ marginBottom: 40 }}>
            <span className="eyebrow">למה חוגגים אצלנו</span>
            <h2 className="h-lg" style={{ marginTop: 16 }}>
              אירוע לכל סיבה
            </h2>
          </div>
          <div className="event-types">
            {TYPES.map((x) => (
              <div className="rv" key={x.t}>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {reels.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="eyebrow">מהאירועים שלנו</span>
                <h2 className="h-lg">ככה זה נראה אצלנו</h2>
              </div>
              <a className="btn btn-ghost" href={SITE.instagram} target="_blank" rel="noopener">
                עוד באינסטגרם
              </a>
            </div>
            <div className="rv">
              <Reels videos={reels} autoFirst />
            </div>
          </div>
        </section>
      )}

      <section className="sec-tight">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">המקום</span>
              <h2 className="h-lg">חלל שעושה חשק לחגוג</h2>
            </div>
            <a className="btn btn-ghost" href="/gallery">
              לגלריה המלאה
            </a>
          </div>
          <div className="ev-mosaic">
            {PLACE.map((n, i) => (
              <figure className="rv" key={n} style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
                <Pic i={img(n, "חלל המסעדה בשלושת הקצבים")} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-tight" style={{ background: "var(--bg-2)" }}>
        <div className="wrap">
          <div className="rv" style={{ marginBottom: 40 }}>
            <span className="eyebrow">איך זה עובד</span>
            <h2 className="h-lg" style={{ marginTop: 16 }}>
              שלושה צעדים לאירוע מושלם
            </h2>
          </div>
          <div className="event-types three">
            {STEPS.map((s) => (
              <div className="rv" key={s.n}>
                <span className="story-num">{s.n}</span>
                <h3 style={{ marginTop: 10 }}>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="lead" style={{ scrollMarginTop: 80 }}>
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">בואו נדבר</span>
            <h2 className="h-lg">מתכננים אירוע?</h2>
            <p className="lead">השאירו פרטים ונחזור אליכם עם הצעה מותאמת. להזמנת חדר ה-VIP אפשר גם להתקשר ישירות למסעדה.</p>
            <p>
              <a className="gold" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
            </p>
          </div>
          <div className="rv">
            <LeadForm kind="event" />
          </div>
        </div>
      </section>
    </div>
  );
}
