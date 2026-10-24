import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/LegalPolicyPage";
import { absoluteUrl } from "@/lib/content";
import { getLegalPolicy } from "@/lib/legal";

const policy = getLegalPolicy("terms");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.description,
  alternates: { canonical: absoluteUrl("/terms") }
};

export default function TermsPage() {
  return <LegalPolicyPage policyKey="terms" />;
}
