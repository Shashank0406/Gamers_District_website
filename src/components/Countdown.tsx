"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/lib/constants";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function getTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, done: false };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

type CountdownProps = {
  className?: string;
  compact?: boolean;
};

export default function Countdown({ className = "", compact = false }: CountdownProps) {
  const targetMs = new Date(BRAND.openingDateIso).getTime();
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(targetMs));
    const id = window.setInterval(() => {
      setTime(getTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  if (!time) {
    return (
      <div
        className={`grid grid-cols-4 gap-2 sm:gap-4 ${className}`}
        aria-hidden="true"
      >
        {["DAYS", "HRS", "MIN", "SEC"].map((label) => (
          <div
            key={label}
            className="rounded-sm border border-[var(--gd-border)] bg-black/40 px-2 py-3 text-center backdrop-blur-sm sm:px-4 sm:py-4"
          >
            <div className="font-display text-2xl font-bold tracking-wider text-gd-ice sm:text-4xl">
              --
            </div>
            <div className="mt-1 text-[10px] tracking-[0.2em] text-gd-muted sm:text-xs">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (time.done) {
    return (
      <div
        className={`rounded-sm border border-gd-teal/40 bg-gd-teal/10 px-6 py-5 text-center gd-glow-teal ${className}`}
        role="status"
      >
        <p className="font-display text-xl font-bold tracking-[0.15em] text-gd-teal sm:text-2xl">
          WE&apos;RE OPEN
        </p>
        <p className="mt-2 text-sm text-gd-ice/80">
          THE GAMERS DISTRICT is live in Kokapet. Walk in and play.
        </p>
      </div>
    );
  }

  const units = [
    { label: "DAYS", value: time.days },
    { label: "HRS", value: time.hours },
    { label: "MIN", value: time.minutes },
    { label: "SEC", value: time.seconds },
  ];

  return (
    <div
      className={`grid grid-cols-4 gap-2 sm:gap-4 ${className}`}
      role="timer"
      aria-live="polite"
      aria-label={`Countdown to opening: ${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds`}
    >
      {units.map(({ label, value }) => (
        <div
          key={label}
          className={`rounded-sm border border-[var(--gd-border)] bg-black/50 text-center backdrop-blur-sm ${
            compact ? "px-2 py-2.5 sm:px-3 sm:py-3" : "px-2 py-3 sm:px-4 sm:py-4"
          }`}
        >
          <div
            className={`font-display font-bold tracking-wider text-gd-ice tabular-nums ${
              compact ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"
            }`}
          >
            {pad(value)}
          </div>
          <div className="mt-1 text-[10px] tracking-[0.2em] text-gd-muted sm:text-xs">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
