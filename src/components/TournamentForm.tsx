"use client";

import { FormEvent, useRef, useState } from "react";
import { BRAND, TOURNAMENT } from "@/lib/constants";

export default function TournamentForm() {
  const nextRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    setMessage("");
    const fileInput = event.currentTarget.elements.namedItem(
      "attachment",
    ) as HTMLInputElement | null;
    const file = fileInput?.files?.[0];

    if (!file) {
      event.preventDefault();
      setMessage("Upload the UPI payment screenshot before submitting.");
      return;
    }
    if (file.size > TOURNAMENT.maxScreenshotBytes) {
      event.preventDefault();
      setMessage("Payment screenshot must be 10 MB or smaller.");
      return;
    }

    const captainEmail = event.currentTarget.elements.namedItem(
      "player_1_email",
    ) as HTMLInputElement | null;
    const replyTo = event.currentTarget.elements.namedItem(
      "email",
    ) as HTMLInputElement | null;
    if (captainEmail && replyTo) {
      replyTo.value = captainEmail.value;
    }
    if (nextRef.current) {
      nextRef.current.value = `${window.location.origin}/tournaments/thanks/`;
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
      <input type="hidden" name="_subject" value="Tournament registration" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input
        ref={nextRef}
        type="hidden"
        name="_next"
        defaultValue={`${BRAND.domain}/tournaments/thanks/`}
      />
      <input type="hidden" name="tournament_date" value={TOURNAMENT.dateDisplay} />
      <input type="hidden" name="entry_fee" value={TOURNAMENT.entryFee} />
      <input type="hidden" name="upi_id" value={TOURNAMENT.upiId} />
      <input type="hidden" name="payee_name" value={TOURNAMENT.payeeName} />
      <input type="hidden" name="email" value="" />
      <input
        type="text"
        name="_honey"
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
          name="team_name"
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
                  name={`player_${index + 1}_name`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "name" : "off"}
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                AGE
                <input
                  required
                  type="number"
                  name={`player_${index + 1}_age`}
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
                  name={`player_${index + 1}_occupation`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "organization-title" : "off"}
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                GAME USER ID
                <input
                  required
                  name={`player_${index + 1}_game_user_id`}
                  className="gd-input mt-2"
                  autoComplete="off"
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                WHATSAPP PHONE
                <input
                  required
                  type="tel"
                  name={`player_${index + 1}_phone`}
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
                  name={`player_${index + 1}_email`}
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
          name="attachment"
          accept="image/png,image/jpeg,image/webp,image/heic"
          className="gd-input mt-2"
        />
        <span className="mt-2 block text-[11px] text-gd-muted/80">
          Upload the UPI payment proof. Max 10 MB.
        </span>
      </label>

      <button
        type="submit"
        className="mt-8 inline-flex w-full items-center justify-center rounded-sm bg-gd-teal px-6 py-3 font-display text-xs font-bold tracking-[0.18em] text-gd-black transition hover:bg-gd-ice sm:w-auto"
      >
        SUBMIT REGISTRATION
      </button>

      {message ? (
        <p className="mt-4 text-sm text-red-300" role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
