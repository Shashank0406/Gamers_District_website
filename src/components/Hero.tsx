"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { HERO } from "@/lib/constants";
import Countdown from "./Countdown";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden"
      aria-label="Hero"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Competitive esports arena atmosphere"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gd-black/80 via-gd-black/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gd-black via-gd-black/35 to-transparent" />
        <div className="absolute inset-0 gd-grid-bg opacity-20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <motion.p
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-[11px] font-semibold tracking-[0.28em] text-gd-teal sm:text-xs"
        >
          {HERO.brandLine}
        </motion.p>

        <motion.h1
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-gd-ice sm:text-6xl lg:text-7xl"
        >
          {HERO.headline}
        </motion.h1>

        <motion.p
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-4 max-w-xl font-display text-base tracking-[0.12em] text-gd-teal sm:text-lg"
        >
          {HERO.subheadline}
        </motion.p>

        <motion.p
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-gd-muted sm:text-base"
        >
          {HERO.description}
        </motion.p>

        <motion.div
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link
            href={HERO.primaryCta.href}
            className="inline-flex items-center justify-center rounded-sm bg-gd-teal px-6 py-3 font-display text-xs font-bold tracking-[0.18em] text-gd-black transition hover:bg-gd-ice"
          >
            {HERO.primaryCta.label}
          </Link>
          <Link
            href={HERO.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-sm border border-gd-ice/25 bg-white/5 px-6 py-3 font-display text-xs font-semibold tracking-[0.18em] text-gd-ice backdrop-blur-sm transition hover:border-gd-teal/50 hover:text-gd-teal"
          >
            {HERO.secondaryCta.label}
          </Link>
        </motion.div>

        <motion.div
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 max-w-lg"
        >
          <Countdown />
        </motion.div>
      </div>
    </section>
  );
}
