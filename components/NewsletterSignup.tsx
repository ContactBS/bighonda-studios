import { NewsletterForm } from "@/components/NewsletterForm";
import type { Locale } from "@/lib/i18n-config";
import { getLocalizedContent } from "@/lib/localized-content";
import { isNewsletterConfigured } from "@/lib/newsletter/provider";

export function NewsletterSignup({ locale = "en", variant = "default" }: { locale?: Locale; variant?: "default" | "podcast" | "footer" }) {
  if (!isNewsletterConfigured()) {
    if (process.env.NODE_ENV !== "development" || variant === "footer") return null;
    return <p className="content-wrap newsletter-config-note">Newsletter signup is available after the email provider is configured.</p>;
  }
  const { newsletter } = getLocalizedContent(locale).site;
  return (
    <section aria-label={newsletter.headline} className={variant === "footer" ? "newsletter-footer" : "section-pad bg-bone"}>
      <div className={variant === "footer" ? "" : "content-wrap newsletter-wrap"}>
        <p className="eyebrow">{variant === "podcast" ? { en: "Continue the conversation", fr: "Poursuivons la conversation", sv: "Fortsätt samtalet" }[locale] : { en: "Newsletter", fr: "Newsletter", sv: "Nyhetsbrev" }[locale]}</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight">{newsletter.headline}</h2>
        <p className="mt-4 max-w-2xl leading-8">{newsletter.description}</p>
        <div className="mt-6"><NewsletterForm locale={locale} submitLabel={newsletter.buttonLabel} /></div>
      </div>
    </section>
  );
}
