"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { BRAND, LOCATION } from "@/lib/constants";

export default function Location() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="location"
      className="relative scroll-mt-20 border-t border-[var(--gd-border)] bg-gd-black py-20 sm:py-28"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2
            id="location-heading"
            className="font-display text-3xl font-bold tracking-tight text-gd-ice sm:text-5xl"
          >
            {LOCATION.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gd-muted sm:text-base">
            {LOCATION.body}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.08 }}
          className="mt-10 grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-sm border border-[var(--gd-border)] bg-gd-surface p-6 sm:p-8">
            <p className="font-display text-xs tracking-[0.22em] text-gd-teal">
              {BRAND.name}
            </p>
            <div className="mt-5 flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-gd-teal" size={20} aria-hidden="true" />
              <div>
                <p className="text-lg font-medium text-gd-ice">{BRAND.location.full}</p>
                <p className="mt-2 text-sm text-gd-muted">
                  Find us on Google Maps as Gamers District.
                </p>
              </div>
            </div>
            <p className="mt-6 font-display text-sm tracking-[0.14em] text-gd-muted">
              OPENING {BRAND.openingDisplay}
            </p>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-display text-xs tracking-[0.16em] text-gd-teal transition hover:text-gd-ice"
            >
              {LOCATION.mapsLabel}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[240px] items-center justify-center rounded-sm border border-[var(--gd-border)] bg-gd-charcoal/80 p-8 text-center transition hover:border-gd-teal/50 hover:bg-gd-surface"
            aria-label={LOCATION.mapsCta}
          >
            <div>
              <MapPin
                className="mx-auto text-gd-teal transition group-hover:scale-110"
                size={32}
                aria-hidden="true"
              />
              <p className="mt-4 font-display text-xs tracking-[0.2em] text-gd-ice">
                {LOCATION.mapsCta}
              </p>
              <p className="mt-2 text-sm text-gd-muted">
                {BRAND.location.display}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs text-gd-teal">
                Google Maps
                <ExternalLink size={12} aria-hidden="true" />
              </p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
