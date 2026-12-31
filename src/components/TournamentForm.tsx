"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { TOURNAMENT } from "@/lib/constants";

type ForminitResult = {
  success?: boolean;
  message?: string;
  error?: string;
};

export default function TournamentForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setMessage("");
    const form = event.currentTarget;
    const fileInput = form.elements.namedItem(
      "fi-file-payment_screenshot",
    ) as HTMLInputElement | null;
    const file = fileInput?.files?.[0];

    if (!file) {
      setMessage("Upload the UPI payment screenshot before submitting.");
      return;
    }
    if (file.size > TOURNAMENT.maxScreenshotBytes) {
      setMessage("Payment screenshot must be 10 MB or smaller.");
      return;
    }

    const captainEmail = form.elements.namedItem(
      "fi-email-player_1_email",
    ) as HTMLInputElement | null;
    const formData = new FormData(form);
    if (captainEmail?.value) {
      formData.set("fi-sender-email", captainEmail.value);
    }

    setSubmitting(true);
    try {
      const response = await fetch(TOURNAMENT.formAction, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      let result: ForminitResult | null = null;
      try {
        result = (await response.json()) as ForminitResult;
      } catch {
        result = null;
      }

      if (!response.ok || result?.success === false) {
        setMessage(
          result?.message ||
            "Registration could not be sent. Please try again.",
        );
        return;
      }

      router.push("/tournaments/thanks/");
    } catch {
      setMessage(
        "Registration could not be sent. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      action={TOURNAMENT.formAction}
      method="POST"
      encType="multipart/form-data"
      onSubmit={onSubmit}
      className="rounded-sm border border-[var(--gd-border)] bg-gd-surface p-5 sm:p-8"
    >
      <input
        type="hidden"
        name="fi-text-tournament_date"
        value={TOURNAMENT.dateDisplay}
      />
      <input
        type="hidden"
        name="fi-text-entry_fee"
        value={TOURNAMENT.entryFee}
      />
      <input type="hidden" name="fi-text-upi_id" value={TOURNAMENT.upiId} />
      <input
        type="hidden"
        name="fi-text-payee_name"
        value={TOURNAMENT.payeeName}
      />
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <p className="mb-6 text-sm leading-relaxed text-gd-muted">
        {TOURNAMENT.whatsappConfirmation} Use each player&apos;s WhatsApp phone
        number in the phone field.
      </p>

      <label className="block text-xs tracking-[0.16em] text-gd-muted">
        TEAM NAME
        <input
          required
          name="fi-text-team_name"
          className="gd-input mt-2"
          autoComplete="organization"
        />
      </label>

      <div className="mt-8 space-y-6">
        {Array.from({ length: TOURNAMENT.teamSize }, (_, index) => (
          <fieldset
            key={index}
            className="rounded-sm border border-[var(--gd-border)] p-4 sm:p-5"
          >
            <legend className="px-2 font-display text-xs tracking-[0.18em] text-gd-teal">
              PLAYER {index + 1}
              {index === 0 ? " · CAPTAIN" : ""}
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                NAME
                <input
                  required
                  name={`fi-text-player_${index + 1}_name`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "name" : "off"}
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                AGE
                <input
                  required
                  type="number"
                  name={`fi-number-player_${index + 1}_age`}
                  min={TOURNAMENT.minAge}
                  max={TOURNAMENT.maxAge}
                  step={1}
                  inputMode="numeric"
                  className="gd-input mt-2"
                  autoComplete="off"
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                OCCUPATION
                <input
                  required
                  name={`fi-text-player_${index + 1}_occupation`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "organization-title" : "off"}
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                GAME USER ID
                <input
                  required
                  name={`fi-text-player_${index + 1}_game_user_id`}
                  className="gd-input mt-2"
                  autoComplete="off"
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                WHATSAPP PHONE
                <input
                  required
                  type="tel"
                  name={`fi-text-player_${index + 1}_phone`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "tel" : "off"}
                  aria-describedby={`player-${index + 1}-whatsapp-hint`}
                />
                <span
                  id={`player-${index + 1}-whatsapp-hint`}
                  className="mt-2 block text-[11px] normal-case tracking-normal text-gd-muted/80"
                >
                  {TOURNAMENT.whatsappPhoneHint}
                </span>
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                EMAIL
                <input
                  required
                  type="email"
                  name={`fi-email-player_${index + 1}_email`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "email" : "off"}
                />
              </label>
            </div>
          </fieldset>
        ))}
      </div>

      <label className="mt-8 block text-xs tracking-[0.16em] text-gd-muted">
        PAYMENT SCREENSHOT
        <input
          required
          type="file"
          name="fi-file-payment_screenshot"
          accept="image/png,image/jpeg,image/webp,image/heic"
          className="gd-input mt-2"
        />
        <span className="mt-2 block text-[11px] text-gd-muted/80">
          Upload the UPI payment proof. Max 10 MB.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 inline-flex w-full items-center justify-center rounded-sm bg-gd-teal px-6 py-3 font-display text-xs font-bold tracking-[0.18em] text-gd-black transition hover:bg-gd-ice disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {submitting ? "SENDING…" : "SUBMIT REGISTRATION"}
      </button>

      {message ? (
        <p className="mt-4 text-sm text-red-300" role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
