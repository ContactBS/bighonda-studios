import type { Metadata } from "next";
import { LegalNotice } from "@/components/LegalNotice";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { absoluteUrl, photos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Photography",
  description: "Photography by Saul Loubassa Bighonda, with print, licensing, and commission enquiries.",
  alternates: { canonical: absoluteUrl("/photography") }
};

export default function PhotographyPage() {
  return (
    <section className="section-pad">
      <div className="content-wrap">
        <SectionHeader
          eyebrow="Photography"
          headingLevel={1}
          title="Fine-art, editorial, and commissioned images."
          description="Browse photographs by category, enquire about prints or licensing, or commission Saul for a creative session."
        />
        <div className="mt-6">
          <LegalNotice />
        </div>
        <div className="mt-10">
          <PhotoGallery photos={photos} />
        </div>
      </div>
    </section>
  );
}
