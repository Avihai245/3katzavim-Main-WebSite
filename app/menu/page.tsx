import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BUSINESS, MENU, MENU_DISCLAIMER, MENU_INTRO } from "@/lib/menu";
import { img } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "תפריט",
  description: "התפריט של שלושת הקצבים נתניה: מנות פתיחה, שיפודים על האש, נתחים מובחרים, פלטת בשרים לפי משקל, עיקריות ועסקיות צהריים.",
  alternates: { canonical: "/menu" },
};

const slug = (i: number) => `s${i}`;

export default function MenuPage() {
  return (
    <>
      <PageHero eyebrow="התפריט" title="מהקצביה אל האש" lead="נתחים מובחרים, שיפודים על הגחלים ושפע של סלטי הבית. בתיאבון." mosaic={["gallery-37", "gallery-27", "gallery-43"].map((n) => img(n, ""))} />
      <nav className="menu-tabs" aria-label="קטגוריות בתפריט">
        <div className="wrap">
          {MENU.map((s, i) => (
            <a key={s.title} href={`#${slug(i)}`}>
              {s.title}
            </a>
          ))}
          <a href="#business">עסקיות צהריים</a>
        </div>
      </nav>
      <section className="sec-tight" style={{ paddingTop: 50 }}>
        <div className="wrap">
          <p className="menu-intro rv">{MENU_INTRO}</p>
          {MENU.map((s, i) => (
            <div className="menu-sec" id={slug(i)} key={s.title}>
              <h2 className="rv">{s.title}</h2>
              {s.note && <p className="note rv">{s.note}</p>}
              <div className="menu-list">
                {s.items.map((it) => (
                  <div className="mi rv" key={it.name}>
                    <div className="mi-top">
                      <span className="mi-name">
                        {it.name}
                        {it.weight && <span className="mi-w">{it.weight}</span>}
                      </span>
                      <span className="mi-dots" aria-hidden="true" />
                      {it.price && <span className="mi-price">{it.price}</span>}
                    </div>
                    {it.desc && <p className="mi-desc">{it.desc}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="menu-sec" id="business">
            <span className="eyebrow rv">ימי חול · 12:00 עד 17:00</span>
            <h2 className="rv" style={{ marginTop: 12 }}>
              עסקיות צהריים
            </h2>
            <p className="note rv">{BUSINESS.intro}</p>
            <div className="menu-list">
              <div className="mi rv">
                <div className="mi-top">
                  <span className="mi-name">{BUSINESS.main.title}</span>
                  <span className="mi-dots" aria-hidden="true" />
                  <span className="mi-price">{BUSINESS.main.price}</span>
                </div>
                <p className="mi-desc">{BUSINESS.main.options}</p>
                <p className="mi-desc">{BUSINESS.main.upgrade}</p>
              </div>
              <div className="mi rv">
                <div className="mi-top">
                  <span className="mi-name">תוספת אישית ושתיה</span>
                </div>
                <p className="mi-desc">תוספות: {BUSINESS.sides}</p>
                <p className="mi-desc">שתיה: {BUSINESS.drinks}</p>
              </div>
              {BUSINESS.extras.map((x) => (
                <div className="mi rv" key={x.name}>
                  <div className="mi-top">
                    <span className="mi-name">{x.name}</span>
                    <span className="mi-dots" aria-hidden="true" />
                    <span className="mi-price">{x.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="note" style={{ marginTop: 50, color: "var(--muted)", fontSize: 14 }}>
            {MENU_DISCLAIMER} המחירים בשקלים.
          </p>
        </div>
      </section>
      <section className="cta-band" style={{ padding: "100px 0" }}>
        <div className="wrap rv">
          <h2 className="h-lg">רעבים? בואו לשבת אצלנו</h2>
          <div className="btns">
            <a className="btn btn-solid" href={SITE.reserveUrl} target="_blank" rel="noopener">
              הזמנת שולחן
            </a>
            <a className="btn btn-ghost" href={SITE.shopUrl} target="_blank" rel="noopener">
              הזמנה אונליין למשלוח ואיסוף
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
