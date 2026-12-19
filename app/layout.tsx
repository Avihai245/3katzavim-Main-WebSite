import type { Metadata, Viewport } from "next";
import "@fontsource/heebo/300.css";
import "@fontsource/heebo/400.css";
import "@fontsource/heebo/500.css";
import "@fontsource/frank-ruhl-libre/hebrew-500.css";
import "@fontsource/frank-ruhl-libre/latin-500.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import A11yWidget from "@/components/A11yWidget";
import Effects from "@/components/Effects";
import { SITE } from "@/lib/site";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "שלושת הקצבים | מסעדת בשרים כשרה בנתניה", template: "%s | שלושת הקצבים נתניה" },
  description:
    "שלושת הקצבים, מסעדת הבשרים החדשה של נתניה. נתחים מובחרים מהקצביה המשפחתית, שיפודים על האש, חדר VIP לאירועים עד 40 איש. ראובן ברקת 16, נתניה.",
  openGraph: { type: "website", locale: "he_IL", siteName: SITE.name, images: ["/videos/hero-desktop.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0c0a09", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  servesCuisine: ["Steakhouse", "Grill", "Kosher"],
  telephone: "+972-77-558-6397",
  url: SITE.url,
  menu: SITE.url + "/menu",
  acceptsReservations: SITE.reserveUrl,
  address: { "@type": "PostalAddress", streetAddress: "ראובן ברקת 16", addressLocality: "נתניה", addressCountry: "IL" },
  sameAs: [SITE.instagram, SITE.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const logo = img("logo", "שלושת הקצבים");
  return (
    <html lang="he" dir="rtl">
      <body>
        <a className="skip" href="#main">
          דלג לתוכן
        </a>
        <Header logo={logo?.src ?? null} />
        <main id="main">{children}</main>
        <Footer />
        <Effects />
        <CookieBanner />
        <A11yWidget />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
