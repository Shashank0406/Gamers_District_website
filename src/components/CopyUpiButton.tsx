"use client";

import { useState } from "react";
import { TOURNAMENT } from "@/lib/constants";

export default function CopyUpiButton() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(TOURNAMENT.upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-2 font-display text-[10px] tracking-[0.16em] text-gd-teal transition hover:text-gd-ice"
    >
      {copied ? "COPIED" : "COPY UPI ID"}
    </button>
  );
}
