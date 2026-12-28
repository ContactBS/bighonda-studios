import { baseMetadata, SiteDocument } from "@/components/SiteDocument";
import { isLocale } from "@/lib/i18n-config";
import "../globals.css";

export const metadata = baseMetadata;

export default async function LocalizedLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  return <SiteDocument locale={isLocale(locale) ? locale : "en"}>{children}</SiteDocument>;
}
