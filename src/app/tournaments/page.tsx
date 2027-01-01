import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TournamentForm from "@/components/TournamentForm";
import CopyUpiButton from "@/components/CopyUpiButton";
import { BRAND, TOURNAMENT } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Tournaments | ${BRAND.name}`,
  description: `Register a 5-player team for the Gamers District tournament on ${TOURNAMENT.dateDisplay}. Prize ${TOURNAMENT.prize}. Entry ${TOURNAMENT.entryFee}.`,
};

export default function TournamentsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-[var(--gd-border)] bg-gd-charcoal pb-16 pt-28 sm:pb-20 sm:pt-32">
          <div className="absolute inset-0 gd-grid-bg opacity-30" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <p className="font-display text-[11px] font-semibold tracking-[0.28em] text-gd-teal sm:text-xs">
              {BRAND.name} · {BRAND.location.display}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-gd-ice sm:text-6xl">
              {TOURNAMENT.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gd-muted sm:text-base">
              Register a {TOURNAMENT.teamSize}-player team, pay the entry fee by
              UPI, and upload the payment screenshot. Submissions go to{" "}
              {BRAND.email}. {TOURNAMENT.whatsappConfirmation}
            </p>
          </div>
        </section>

        <section className="border-b border-[var(--gd-border)] bg-gd-black py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {[
              { label: "DATE", value: TOURNAMENT.dateDisplay },
              { label: "PRIZE", value: TOURNAMENT.prize },
              { label: "ENTRY", value: TOURNAMENT.entryFee },
              { label: "TEAM SIZE", value: `${TOURNAMENT.teamSize} PLAYERS` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-sm border border-[var(--gd-border)] bg-gd-surface p-5"
              >
                <p className="font-display text-[10px] tracking-[0.2em] text-gd-muted">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-lg tracking-[0.08em] text-gd-ice">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-8">
            <p className="text-sm text-gd-muted">{TOURNAMENT.prizeBreakdown}</p>
          </div>
        </section>

        <section className="bg-gd-charcoal py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="rounded-sm border border-[var(--gd-border)] bg-gd-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-gd-ice">
                PAY THE ENTRY
              </h2>
              <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-gd-muted">
                <li>Pay {TOURNAMENT.entryFee} by UPI before you submit.</li>
                <li>Use the UPI ID and payee name below. Do not send cash.</li>
                <li>Upload the payment screenshot with all 5 player details.</li>
                <li>
                  Use each player&apos;s WhatsApp phone number.{" "}
                  {TOURNAMENT.whatsappConfirmation}
                </li>
              </ol>
              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="font-display text-[10px] tracking-[0.2em] text-gd-muted">
                    UPI ID
                  </dt>
                  <dd className="mt-1 text-lg text-gd-teal">{TOURNAMENT.upiId}</dd>
                  <CopyUpiButton />
                </div>
                <div>
                  <dt className="font-display text-[10px] tracking-[0.2em] text-gd-muted">
                    PAYEE NAME
                  </dt>
                  <dd className="mt-1 text-lg text-gd-ice">
                    {TOURNAMENT.payeeName}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-gd-ice">
                TEAM REGISTRATION
              </h2>
              <p className="mb-5 text-sm leading-relaxed text-gd-muted">
                Enter name, age, occupation, Game user ID, WhatsApp phone, and
                email for every player. Every field is required. If you submit
                with anything missing, the form lists the fields to fill.{" "}
                {TOURNAMENT.whatsappConfirmation}
              </p>
              <TournamentForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
