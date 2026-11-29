"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HERO } from "@/lib/constants";
import BrandLogo from "./BrandLogo";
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
        <div className="absolute inset-0 bg-gradient-to-r from-gd-black via-gd-black/85 to-gd-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-gd-black via-gd-black/50 to-transparent" />
        <div className="absolute inset-0 gd-grid-bg opacity-40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-[150px] sm:w-[190px] lg:w-[230px]"
        >
          <BrandLogo priority />
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.03 }}
          className="mt-5 font-display text-[11px] font-semibold tracking-[0.28em] text-gd-teal sm:text-xs"
        >
          {HERO.brandLine}
        </motion.p>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.08 }}
          className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-gd-ice sm:text-6xl lg:text-7xl"
        >
          {HERO.headline}
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.14 }}
          className="mt-4 max-w-xl font-display text-base tracking-[0.12em] text-gd-teal sm:text-lg"
        >
          {HERO.subheadline}
        </motion.p>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.2 }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-gd-muted sm:text-base"
        >
          {HERO.description}
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.26 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a
            href={HERO.primaryCta.href}
            className="inline-flex items-center justify-center rounded-sm bg-gd-teal px-6 py-3 font-display text-xs font-bold tracking-[0.18em] text-gd-black transition hover:bg-gd-ice"
          >
            {HERO.primaryCta.label}
          </a>
          <a
            href={HERO.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-sm border border-gd-ice/25 bg-white/5 px-6 py-3 font-display text-xs font-semibold tracking-[0.18em] text-gd-ice backdrop-blur-sm transition hover:border-gd-teal/50 hover:text-gd-teal"
          >
            {HERO.secondaryCta.label}
          </a>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.34 }}
          className="mt-10 max-w-lg"
        >
          <Countdown />
        </motion.div>
      </div>
    </section>
  );
}
