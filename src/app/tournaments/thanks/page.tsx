import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND, TOURNAMENT } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Registration sent | ${BRAND.name}`,
  description: `Tournament registration received by ${BRAND.name}.`,
};

export default function TournamentThanksPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center bg-gd-charcoal px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto w-full max-w-2xl rounded-sm border border-[var(--gd-border)] bg-gd-surface p-8">
          <p className="font-display text-[11px] font-semibold tracking-[0.28em] text-gd-teal">
            {BRAND.name}
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-gd-ice sm:text-4xl">
            REGISTRATION SENT.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-gd-muted sm:text-base">
            We received your team details and payment screenshot. We will
            confirm after checking the UPI payment.{" "}
            {TOURNAMENT.whatsappConfirmation} Questions go to{" "}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-gd-teal transition hover:text-gd-ice"
            >
              {BRAND.email}
            </a>
            .
          </p>
          <Link
            href="/tournaments/"
            className="mt-8 inline-flex items-center justify-center rounded-sm bg-gd-teal px-6 py-3 font-display text-xs font-bold tracking-[0.18em] text-gd-black transition hover:bg-gd-ice"
          >
            BACK TO TOURNAMENTS
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
