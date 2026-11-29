import { Mail } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { BRAND } from "@/lib/constants";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[var(--gd-border)] bg-gd-black py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <BrandLogo className="w-[210px] sm:w-[260px]" />
          <p className="mt-4 text-sm text-gd-muted">{BRAND.location.full}</p>
          <p className="mt-1 font-display text-xs tracking-[0.16em] text-gd-teal">
            OPENING {BRAND.openingDisplay}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gd-muted transition hover:text-gd-teal"
          >
            <InstagramIcon />
            Instagram
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex items-center gap-2 text-sm text-gd-muted transition hover:text-gd-teal"
          >
            <Mail size={18} aria-hidden="true" />
            {BRAND.email}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[var(--gd-border)] px-5 pt-6 sm:px-8">
        <p className="text-xs text-gd-muted/70">
          © 2026 {BRAND.name}. All rights reserved.
        </p>
        <p className="mt-2 text-xs text-gd-muted/60">
          Built and maintained by{" "}
          <a
            href="https://www.shashankkurakula.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gd-teal transition hover:text-gd-ice"
          >
            Shashank Kurakula
          </a>
          {" · "}
          <a
            href="https://www.shashankkurakula.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gd-teal transition hover:text-gd-ice"
          >
            www.shashankkurakula.com
          </a>
        </p>
      </div>
    </footer>
  );
}
