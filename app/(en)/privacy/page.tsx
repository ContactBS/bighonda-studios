import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/LegalPolicyPage";
import { absoluteUrl } from "@/lib/content";
import { getLegalPolicy } from "@/lib/legal";

const policy = getLegalPolicy("privacy");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.description,
  alternates: { canonical: absoluteUrl("/privacy") }
};

export default function PrivacyPage() {
  return <LegalPolicyPage policyKey="privacy" />;
}
