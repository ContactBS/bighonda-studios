"use client";

import { useState } from "react";

export function ShareLink({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
      }
    } catch {
      // Cancelling a native share leaves the page unchanged.
    }
  }

  return <button className="studio-button studio-button-outline" onClick={share} type="button">{copied ? "Link copied" : "Share episode"}</button>;
}
