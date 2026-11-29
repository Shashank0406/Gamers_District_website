"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BRAND, OPENING } from "@/lib/constants";
import Countdown from "./Countdown";

export default function OpeningSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="opening"
      className="relative scroll-mt-20 overflow-hidden border-t border-[var(--gd-border)] bg-gd-charcoal py-20 sm:py-28"
      aria-labelledby="opening-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(45,212,191,0.12), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2
            id="opening-heading"
            className="font-display text-3xl font-bold tracking-tight text-gd-ice sm:text-5xl"
          >
            {OPENING.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-gd-muted sm:text-base">
            {OPENING.body}
          </p>
          <p className="mt-8 font-display text-2xl font-bold tracking-[0.2em] text-gd-teal sm:text-3xl">
            {BRAND.openingDisplay}
          </p>
          <div className="mx-auto mt-10 max-w-md">
            <Countdown compact />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
