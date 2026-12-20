import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Pic from "@/components/Pic";
import FeatureVideo from "@/components/FeatureVideo";
import Visit from "@/components/Visit";
import { img, video } from "@/lib/media";
import { PICKS } from "@/lib/picks";

export const metadata: Metadata = {
  title: "אודות",
  description: "שלושת הקצבים, מסעדת בשרים כשרה ויוקרתית בנתניה של משפחה שמנהלת אטליז מצליח כבר שנים.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const film = video("videos/restaurant.mp4");
  return (
    <>
      <PageHero eyebrow="אודות" title="משפחה של קצבים" lead="מסעדת בשרים כשרה ואקסקלוסיבית בנתניה." mosaic={["gallery-17", "gallery-21", "gallery-19"].map((n) => img(n, ""))} />
      <section className="sec">
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">איך הכל התחיל</span>
            <h2 className="h-lg">מהאטליז אל המסעדה</h2>
            <p className="lead">
              במסעדת שלושת הקצבים אנחנו מאמינים שאין כמו בשר איכותי לצד יין משובח ומותאם כדי להפוך את החיים למאושרים. וכשהבעלים של המסעדה מנהלים
              אטליז מצליח, האמונה הזו הופכת לחגיגה על הצלחת שלכם.
            </p>
            <p className="lead">
              במשך שנים המשפחה מספקת נתחי בשר מובחרים לאינספור בתי אב, ולאחרונה התגברה התשוקה להאכיל אתכם בסביבה מפנקת, באווירה יוקרתית ומלאה
              בחום ובשפע. כך נולדה מסעדת שלושת הקצבים.
            </p>
          </div>
          <div className="rv">
            {film ? <FeatureVideo src={film} poster={film.replace(".mp4", ".jpg")} label="סרטון על מסעדת שלושת הקצבים" /> : <div className="split-media"><Pic i={img(PICKS.aboutSide, "המסעדה")} /></div>}
          </div>
        </div>
      </section>
      <section className="sec-tight" style={{ background: "var(--bg-2)" }}>
        <div className="wrap rv" style={{ maxWidth: 900, textAlign: "center" }}>
          <span className="eyebrow">מה מחכה לכם</span>
          <p className="h-md" style={{ marginTop: 22, lineHeight: 1.45, fontFamily: "var(--display)" }}>
            שלל שיפודים מהקלאסיקות של קבב ופרגית ועד חוט שדרה, שקדים ואנטריקוט. פלטות בשרים לפי משקל וסטייקים שאפשר רק לחלום עליהם, כמו רוסיני
            או עגלה שחורה על העצם. והכל בליווי יין משובח, לאפות חמות מהטאבון ושלל סלטים תוצרת בית.
          </p>
          <p className="lead" style={{ margin: "26px auto 0" }}>
            אנחנו כאן, כשרים, טריים ומוקפדים, כדי לתת לכם חוויה קולינרית מושלמת.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 34, flexWrap: "wrap" }}>
            <Link className="btn btn-solid" href="/menu">
              לתפריט
            </Link>
            <Link className="btn btn-ghost" href="/events">
              אירועים
            </Link>
          </div>
        </div>
      </section>
      <Visit />
    </>
  );
}
