"use client";

import { FormEvent, useId, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n-config";
import { localizedPath } from "@/lib/i18n-config";

const copy = {
  en: { email: "Email address", consent: "Send me free Bighonda Studios updates by email. I can unsubscribe at any time.", submit: "Subscribe", pending: "Submitting...", success: "Check your inbox to confirm your subscription.", privacy: "Privacy Policy", rateLimited: "Too many requests. Please try again later.", unavailable: "Signup is unavailable right now.", error: "Signup failed. Please try again." },
  fr: { email: "Adresse e-mail", consent: "Envoyez-moi gratuitement les actualités de Bighonda Studios. Je peux me désabonner à tout moment.", submit: "S'abonner", pending: "Envoi en cours...", success: "Vérifiez votre boîte de réception pour confirmer votre abonnement.", privacy: "Politique de confidentialité", rateLimited: "Trop de demandes. Veuillez réessayer plus tard.", unavailable: "L'inscription est indisponible pour le moment.", error: "L'inscription a échoué. Veuillez réessayer." },
  sv: { email: "E-postadress", consent: "Skicka mig kostnadsfria uppdateringar från Bighonda Studios. Jag kan avsluta prenumerationen när som helst.", submit: "Prenumerera", pending: "Skickar...", success: "Kontrollera din inkorg för att bekräfta prenumerationen.", privacy: "Integritetspolicy", rateLimited: "För många förfrågningar. Försök igen senare.", unavailable: "Prenumerationen är inte tillgänglig just nu.", error: "Prenumerationen misslyckades. Försök igen." }
} as const;

export function NewsletterForm({ locale = "en", submitLabel }: { locale?: Locale; submitLabel?: string }) {
  const labels = copy[locale];
  const emailId = useId();
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    let errorMessage: string = labels.error;
    setStatus("pending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), consent: data.get("consent") === "on", website: data.get("website") })
      });
      if (!response.ok) {
        errorMessage = response.status === 429 ? labels.rateLimited : response.status === 503 ? labels.unavailable : labels.error;
        throw new Error("Newsletter signup failed");
      }
      setStatus("success");
      setMessage(labels.success);
      form.reset();
    } catch {
      setStatus("error");
      setMessage(errorMessage);
    }
  }

  return (
    <form className="newsletter-form" onSubmit={submit}>
      <label className="grid gap-2 text-sm font-semibold" htmlFor={emailId}>{labels.email}</label>
      <div className="newsletter-row">
        <input autoComplete="email" className="newsletter-input" id={emailId} name="email" required type="email" />
        <button className="studio-button" disabled={status === "pending"} type="submit">{status === "pending" ? labels.pending : submitLabel || labels.submit}</button>
      </div>
      <label className="mt-4 flex gap-3 text-sm leading-7"><input className="mt-2" name="consent" required type="checkbox" /> <span>{labels.consent} <Link className="underline" href={localizedPath("/privacy", locale)}>{labels.privacy}</Link></span></label>
      <input aria-hidden="true" autoComplete="off" className="newsletter-trap" name="website" tabIndex={-1} type="text" />
      <p aria-live="polite" className="mt-3 text-sm" role={status === "error" ? "alert" : undefined}>{message}</p>
    </form>
  );
}
