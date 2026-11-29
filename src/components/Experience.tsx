"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE } from "@/lib/constants";

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-t border-[var(--gd-border)] bg-gd-charcoal py-20 sm:py-28"
      aria-labelledby="experience-heading"
    >
      <div className="absolute inset-0 gd-grid-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2
            id="experience-heading"
            className="font-display text-3xl font-bold tracking-tight text-gd-ice sm:text-5xl"
          >
            {EXPERIENCE.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gd-muted sm:text-base">
            {EXPERIENCE.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {EXPERIENCE.cards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="group relative overflow-hidden rounded-sm border border-[var(--gd-border)] bg-gd-surface"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gd-surface via-gd-surface/20 to-transparent" />
              </div>
              <div className="relative px-5 pb-6 pt-2 sm:px-6">
                <h3 className="font-display text-lg font-bold tracking-[0.12em] text-gd-ice">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gd-muted">
                  {card.description}
                </p>
                <div className="mt-4 h-px w-10 bg-gd-teal/60 transition-all duration-300 group-hover:w-16" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
