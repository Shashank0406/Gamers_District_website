"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-[var(--gd-border)] bg-gd-black/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8"
        aria-label="Primary"
      >
        <a href="#home" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-gd-teal/40 bg-gd-teal/10 font-display text-sm font-bold tracking-wider text-gd-teal transition group-hover:border-gd-teal group-hover:bg-gd-teal/20">
            {BRAND.shortName}
          </span>
          <span className="hidden font-display text-xs font-semibold tracking-[0.18em] text-gd-ice sm:inline md:text-sm">
            {BRAND.name}
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-display text-xs tracking-[0.18em] text-gd-muted transition hover:text-gd-ice"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#opening"
            className="hidden rounded-sm border border-gd-teal/50 bg-gd-teal/10 px-4 py-2 font-display text-[11px] font-semibold tracking-[0.18em] text-gd-teal transition hover:border-gd-teal hover:bg-gd-teal/20 sm:inline-block"
          >
            COMING SOON
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--gd-border)] text-gd-ice lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[var(--gd-border)] bg-gd-black/95 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-sm px-3 py-3 font-display text-sm tracking-[0.18em] text-gd-ice hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-3 px-3">
                <a
                  href="#opening"
                  className="inline-flex w-full items-center justify-center rounded-sm border border-gd-teal/50 bg-gd-teal/10 px-4 py-3 font-display text-xs font-semibold tracking-[0.18em] text-gd-teal"
                  onClick={() => setOpen(false)}
                >
                  COMING SOON
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
