import { serializeJsonLd } from "@/lib/serialize-json-ld.mjs";

type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(data)
      }}
      type="application/ld+json"
    />
  );
}
