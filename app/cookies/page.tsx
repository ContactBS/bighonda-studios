import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/LegalPolicyPage";
import { absoluteUrl } from "@/lib/content";
import { getLegalPolicy } from "@/lib/legal";

const policy = getLegalPolicy("cookies");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.description,
  alternates: { canonical: absoluteUrl("/cookies") }
};

export default function CookiesPage() {
  return <LegalPolicyPage policyKey="cookies" />;
}
