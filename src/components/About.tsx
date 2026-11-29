"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ABOUT } from "@/lib/constants";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-[var(--gd-border)] bg-gd-black py-20 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[var(--gd-border)] sm:aspect-[5/4] lg:aspect-[4/5]"
        >
          <Image
            src={ABOUT.image}
            alt={ABOUT.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-gd-black/50 via-transparent to-gd-teal/10" />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <h2
            id="about-heading"
            className="font-display text-3xl font-bold tracking-tight text-gd-ice sm:text-5xl"
          >
            {ABOUT.title}
            <span className="mt-2 block text-gd-teal">{ABOUT.subtitle}</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-gd-muted sm:text-base">
            {ABOUT.body}
          </p>
          <ul className="mt-8 space-y-3">
            {ABOUT.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm text-gd-ice/90">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gd-teal"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
