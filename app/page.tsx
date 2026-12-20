import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import Manifesto from "@/components/Manifesto";
import Story from "@/components/Story";
import Pic from "@/components/Pic";
import Visit from "@/components/Visit";
import { img } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";

export default function Home() {
  const steps = [
    {
      num: "01 · הקצביה",
      title: "הכל מתחיל בקצביה",
      text: "כבר שנים המשפחה שלנו מספקת נתחים מובחרים לאינספור בתים בנתניה. כל נתח שמגיע אליכם נבחר ביד, נבדק ומוכן אצלנו.",
      img: img(PICKS.story[0], "נתחי בשר טריים בקצביה"),
    },
    {
      num: "02 · האש",
      title: "על גחלים אמיתיות",
      text: "שיפודים מהקלאסיקות של קבב ופרגית ועד חוט שדרה, שקדים ואנטריקוט. סטייקים שאפשר רק לחלום עליהם, צלויים בדיוק כמו שצריך.",
      img: img(PICKS.story[1], "שיפודים על האש"),
    },
    {
      num: "03 · השולחן",
      title: "ושפע על השולחן",
      text: "לאפות חמות מהטאבון, סלטי הבית שנעשים במטבח מדי יום, ויין משובח שמותאם לכל נתח. כשרים, טריים ומוקפדים.",
      img: img(PICKS.story[2], "שולחן ערוך בשלושת הקצבים"),
    },
  ];

  const sig = [
    { t: "רוסיני", d: "מדליוני פילה מיניון ונתחי כבד אווז" },
    { t: "עגלה שחורה על העצם", d: "Boeuf de Côtes, נתח הדגל של הבית" },
    { t: "פלטת בשרים לפי משקל", d: "בוחרים נתחים, אנחנו דואגים לאש" },
  ];

  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="wrap hero-in">
          <p className="hero-kicker">מסעדת בשרים כשרה · נתניה</p>
          <h1>
            המיטב מהקצביה,
            <br />
            <span className="gold">ישר אל הצלחת</span>
          </h1>
          <p className="hero-sub">
            שלושת הקצבים, מסעדת הבשרים החדשה של נתניה. נתחים מובחרים, אש אמיתית
            ואירוח שלא שוכחים.
          </p>
          <div className="hero-btns">
            <a
              className="btn btn-solid"
              href={SITE.reserveUrl}
              target="_blank"
              rel="noopener"
            >
              הזמנת שולחן
            </a>
            <Link className="btn btn-ghost" href="/menu">
              לתפריט
            </Link>
          </div>
          <div className="hero-bar">
            <div>
              <small>כתובת</small>
              ראובן ברקת 16
            </div>
            <div>
              <small>פתוח</small>
              א׳ עד ה׳ · מוצ״ש
            </div>
            <div>
              <small>אירועים</small>
              חדר VIP עד 40 איש
            </div>
          </div>
        </div>
        <span className="scroll-cue" aria-hidden="true" />
      </section>

      <section className="sec manifesto-sec">
        <div className="wrap">
          <Manifesto
            eyebrow="הסיפור שלנו"
            text="כשהבעלים של המסעדה מנהלים אטליז מצליח, האהבה לבשר טוב הופכת לחגיגה על הצלחת שלכם."
            sig="משפחת שלושת הקצבים"
          />
        </div>
      </section>

      <Story steps={steps} />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">מנות הדגל</span>
              <h2 className="h-lg">נתחים שמחכים לכם</h2>
            </div>
            <Link className="btn btn-ghost" href="/menu">
              לתפריט המלא
            </Link>
          </div>
          <div className="sig-grid">
            {sig.map((s, i) => (
              <Link
                href="/menu"
                className="sig-card rv"
                key={s.t}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <Pic i={img(PICKS.signature[i], s.t)} />
                <div className="cap">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--bg-2)" }}>
        <div className="wrap split">
          <div className="split-media rv">
            <Pic i={img(PICKS.vip, "חדר ה-VIP בשלושת הקצבים")} />
          </div>
          <div className="split-body rv">
            <span className="eyebrow">אירועים</span>
            <h2 className="h-lg">כל הטוב הזה, גם באירוע שלכם</h2>
            <p className="lead">
              חדר ה-VIP של המסעדה מארח עד 40 אורחים בפרטיות מלאה. ימי הולדת,
              אירועים משפחתיים וארוחות חברה, עם תפריט מותאם וצוות שדואג לכל פרט.
            </p>
            <div className="facts">
              <div>
                <b>40</b>
                <span>אורחים בחדר VIP</span>
              </div>
              <div>
                <b>100%</b>
                <span>פרטיות</span>
              </div>
              <div>
                <b>כשר</b>
                <span>מטבח בשרי</span>
              </div>
            </div>
            <div className="btns">
              <Link className="btn btn-solid" href="/events">
                לפרטים על אירועים
              </Link>
              <a className="btn btn-ghost" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-tight">
        <div className="wrap sec-head rv" style={{ marginBottom: 34 }}>
          <div>
            <span className="eyebrow">גלריה</span>
            <h2 className="h-lg">הצצה פנימה</h2>
          </div>
          <Link className="btn btn-ghost" href="/gallery">
            לכל התמונות
          </Link>
        </div>
        {[PICKS.strip, PICKS.strip2].map((row, r) => (
          <div
            className="strip-wrap rv"
            key={r}
            style={r ? { marginTop: 14 } : undefined}
          >
            <div className={`strip${r ? " strip-2" : ""}`}>
              {[0, 1].map((copy) =>
                row.map((n) => (
                  <figure
                    key={`${copy}-${n}`}
                    aria-hidden={copy ? true : undefined}
                  >
                    <Pic i={img(n, copy ? "" : "שלושת הקצבים")} />
                  </figure>
                )),
              )}
            </div>
          </div>
        ))}
      </section>

      <Visit />

      <section className="cta-band">
        <div className="bg bg-mosaic" aria-hidden="true">
          {PICKS.ctaMosaic.map((n) => (
            <Pic key={n} i={img(n, "")} />
          ))}
        </div>
        <div className="wrap rv">
          <span className="eyebrow">נתראה ליד האש</span>
          <h2 className="h-xl" style={{ marginTop: 18 }}>
            השולחן שלכם מחכה
          </h2>
          <div className="btns">
            <a
              className="btn btn-solid"
              href={SITE.reserveUrl}
              target="_blank"
              rel="noopener"
            >
              הזמנת שולחן באונטופו
            </a>
            <a
              className="btn btn-ghost"
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener"
            >
              שאלה בוואטסאפ
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
