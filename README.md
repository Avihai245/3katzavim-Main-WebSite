# שלושת הקצבים: אתר תדמית

Next.js (App Router) + GSAP ScrollTrigger + Lenis. RTL, עברית.

## הרצה
```
npm install
npm run dev
```

## עמודים
בית, תפריט, אירועים, גלריה, אודות, צור קשר, מדיניות פרטיות, הצהרת נגישות.

## טפסים
הטפסים שולחים ל-`/api/lead`, שמעביר ל-Webhook של Merge AI.
אפשר להחליף את הכתובת במשתנה סביבה `LEAD_WEBHOOK_URL`.

## תמונות
מקור ב-`media-src/` (לא בגיט). המרה ל-webp:
```
npm run images
```
מה הולך לאן: `lib/picks.ts`.

## סרטונים
- רקע ראשי: `public/videos/hero-desktop.mp4`, `hero-mobile.mp4`
- סרטון ראשי לעמוד אירועים: `public/videos/events/main.mp4` (+ `main.jpg`)
- סרטוני אירועים: `public/videos/events/event-1.mp4` עד `event-5.mp4` (+ `.jpg`)
- סרטון המסעדה (אודות): `public/videos/restaurant.mp4` (+ `.jpg`)

סרטון שקיים בתיקייה מופיע באתר אוטומטית.
