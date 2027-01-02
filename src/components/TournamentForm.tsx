"use client";

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TOURNAMENT } from "@/lib/constants";

type ForminitResult = {
  success?: boolean;
  message?: string;
  error?: string;
};

type FieldIssue = {
  id: string;
  label: string;
};

const GAME_OPTIONS = ["CS2", "Valorant"] as const;

const PLAYER_FIELDS = [
  { key: "name", label: "name", name: (n: number) => `fi-text-player_${n}_name` },
  { key: "age", label: "age", name: (n: number) => `fi-number-player_${n}_age` },
  {
    key: "occupation",
    label: "occupation",
    name: (n: number) => `fi-text-player_${n}_occupation`,
  },
  {
    key: "game_user_id",
    label: "Game user ID",
    name: (n: number) => `fi-text-player_${n}_game_user_id`,
  },
  {
    key: "phone",
    label: "WhatsApp phone",
    name: (n: number) => `fi-text-player_${n}_phone`,
  },
  {
    key: "email",
    label: "email",
    name: (n: number) => `fi-email-player_${n}_email`,
  },
] as const;

function inputByName(form: HTMLFormElement, name: string) {
  return form.elements.namedItem(name) as HTMLInputElement | null;
}

function selectByName(form: HTMLFormElement, name: string) {
  return form.elements.namedItem(name) as HTMLSelectElement | null;
}

function collectIssues(form: HTMLFormElement): FieldIssue[] {
  const issues: FieldIssue[] = [];

  const game = selectByName(form, "fi-select-game");
  if (!game || !GAME_OPTIONS.some((option) => option === game.value)) {
    issues.push({ id: "fi-select-game", label: "Game" });
  }

  const teamName = inputByName(form, "fi-text-team_name");
  if (!teamName?.value.trim()) {
    issues.push({ id: "fi-text-team_name", label: "Team name" });
  }

  for (let player = 1; player <= TOURNAMENT.teamSize; player += 1) {
    for (const field of PLAYER_FIELDS) {
      const name = field.name(player);
      const input = inputByName(form, name);
      const value = input?.value.trim() ?? "";
      const label = `Player ${player} ${field.label}`;

      if (!value) {
        issues.push({ id: name, label });
        continue;
      }

      if (field.key === "age") {
        const age = Number(value);
        if (
          !Number.isInteger(age) ||
          age < TOURNAMENT.minAge ||
          age > TOURNAMENT.maxAge
        ) {
          issues.push({
            id: name,
            label: `${label} (enter an age from ${TOURNAMENT.minAge} to ${TOURNAMENT.maxAge})`,
          });
        }
      }

      if (field.key === "email" && input && !input.validity.valid) {
        issues.push({ id: name, label: `${label} (enter a valid email)` });
      }
    }
  }

  const screenshot = inputByName(form, "fi-file-payment_screenshot");
  const file = screenshot?.files?.[0];
  if (!file) {
    issues.push({
      id: "fi-file-payment_screenshot",
      label: "Payment screenshot",
    });
  } else if (file.size > TOURNAMENT.maxScreenshotBytes) {
    issues.push({
      id: "fi-file-payment_screenshot",
      label: "Payment screenshot (must be 10 MB or smaller)",
    });
  }

  return issues;
}

export default function TournamentForm() {
  const router = useRouter();
  const errorRef = useRef<HTMLDivElement>(null);
  const [issues, setIssues] = useState<FieldIssue[]>([]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function markInvalid(form: HTMLFormElement, nextIssues: FieldIssue[]) {
    const invalid = new Set(nextIssues.map((issue) => issue.id));
    for (const element of Array.from(form.elements)) {
      if (
        (!(element instanceof HTMLInputElement) &&
          !(element instanceof HTMLSelectElement)) ||
        !element.name
      ) {
        continue;
      }
      if (element.type === "hidden" || element.name === "_gotcha") {
        continue;
      }
      element.setAttribute(
        "aria-invalid",
        invalid.has(element.name) ? "true" : "false",
      );
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const form = event.currentTarget;
    const nextIssues = collectIssues(form);
    setIssues(nextIssues);
    markInvalid(form, nextIssues);
    setMessage("");

    if (nextIssues.length > 0) {
      requestAnimationFrame(() => {
        errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        errorRef.current?.focus();
      });
      return;
    }

    const captainEmail = inputByName(form, "fi-email-player_1_email");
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
      noValidate
      onSubmit={onSubmit}
      onChange={(event) => {
        const target = event.target;
        if (
          (!(target instanceof HTMLInputElement) &&
            !(target instanceof HTMLSelectElement)) ||
          issues.length === 0
        ) {
          return;
        }
        const nextIssues = collectIssues(event.currentTarget);
        setIssues(nextIssues);
        markInvalid(event.currentTarget, nextIssues);
      }}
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
        number in the phone field. Every field below is required.
      </p>

      <label className="block text-xs tracking-[0.16em] text-gd-muted">
        GAME
        <select
          required
          id="fi-select-game"
          name="fi-select-game"
          className="gd-input mt-2"
        >
          <option value="">SELECT A GAME</option>
          {GAME_OPTIONS.map((gameOption) => (
            <option key={gameOption} value={gameOption}>
              {gameOption}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-xs tracking-[0.16em] text-gd-muted">
        TEAM NAME
        <input
          required
          id="fi-text-team_name"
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
                  id={`fi-text-player_${index + 1}_name`}
                  name={`fi-text-player_${index + 1}_name`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "name" : "off"}
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                AGE
                <input
                  required
                  id={`fi-number-player_${index + 1}_age`}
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
                  id={`fi-text-player_${index + 1}_occupation`}
                  name={`fi-text-player_${index + 1}_occupation`}
                  className="gd-input mt-2"
                  autoComplete={index === 0 ? "organization-title" : "off"}
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                GAME USER ID
                <input
                  required
                  id={`fi-text-player_${index + 1}_game_user_id`}
                  name={`fi-text-player_${index + 1}_game_user_id`}
                  className="gd-input mt-2"
                  autoComplete="off"
                />
              </label>
              <label className="block text-xs tracking-[0.14em] text-gd-muted">
                WHATSAPP PHONE
                <input
                  required
                  id={`fi-text-player_${index + 1}_phone`}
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
                  id={`fi-email-player_${index + 1}_email`}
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
          id="fi-file-payment_screenshot"
          type="file"
          name="fi-file-payment_screenshot"
          accept="image/png,image/jpeg,image/webp,image/heic"
          className="gd-input mt-2"
        />
        <span className="mt-2 block text-[11px] text-gd-muted/80">
          Upload the UPI payment proof. Max 10 MB.
        </span>
      </label>

      {issues.length > 0 ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-sm border border-red-300/50 bg-red-500/10 p-4"
        >
          <p className="text-sm text-red-200">
            Fill these fields before submitting:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-red-100">
            {issues.map((issue) => (
              <li key={issue.id}>
                <a href={`#${issue.id}`} className="underline-offset-2 hover:underline">
                  {issue.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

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
