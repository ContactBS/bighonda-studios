import type { Metadata } from "next";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import type { Locale } from "@/lib/i18n-config";
import { absoluteUrl, site } from "@/lib/content";

export const baseMetadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  title: {
    default: `${site.brandName} | ${site.ownerName}`,
    template: `%s | ${site.brandName}`
  },
  description: site.seoDescription,
  openGraph: {
    title: `${site.brandName} | ${site.ownerName}`,
    description: site.seoDescription,
    siteName: site.brandName,
    images: [{ url: site.heroImage, width: 1200, height: 630, alt: `${site.brandName} editorial studio image` }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brandName} | ${site.ownerName}`,
    description: site.seoDescription,
    images: [site.heroImage]
  }
};

type SiteDocumentProps = Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>;

export function SiteDocument({ children, locale }: SiteDocumentProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": absoluteUrl("/#person"),
        name: site.ownerName,
        url: absoluteUrl(),
        jobTitle: "Writer, podcaster, photographer, songwriter, music producer, teacher, and speaker",
        image: absoluteUrl(site.portraitImage),
        sameAs: site.socialLinks.filter((link) => ["Instagram", "YouTube", "Spotify", "Apple Music"].includes(link.label)).map((link) => link.url)
      },
      {
        "@type": "Organization",
        "@id": absoluteUrl("/#organization"),
        name: site.brandName,
        url: absoluteUrl(),
        founder: { "@id": absoluteUrl("/#person") }
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: site.brandName,
        url: absoluteUrl(),
        description: site.seoDescription,
        publisher: { "@id": absoluteUrl("/#organization") }
      }
    ]
  };

  const skipLabel = locale === "fr" ? "Aller au contenu" : locale === "sv" ? "Hoppa till innehållet" : "Skip to content";

  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main-content">{skipLabel}</a>
        <JsonLd data={structuredData} />
        <Header locale={locale} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer locale={locale} newsletter={<NewsletterSignup locale={locale} variant="footer" />} />
        <CookieConsent />
      </body>
    </html>
  );
}
