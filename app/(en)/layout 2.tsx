import { baseMetadata, SiteDocument } from "@/components/SiteDocument";
import "../globals.css";

export const metadata = baseMetadata;

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
