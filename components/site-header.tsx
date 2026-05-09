"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, phoneHref } from "@/lib/content";
import { BrandLogo } from "./brand-logo";
import { ButtonLink } from "./button-link";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = ["home", ...navLinks.map((link) => link.href.replace("#", ""))];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -62% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-forest/10 bg-[#fbfffd]/95 shadow-[0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-2xl">
      <div className="mx-auto flex h-20 w-full max-w-[1180px] items-center gap-4 px-4 sm:px-6 lg:gap-5 lg:px-0">
        <Link
          href="#home"
          aria-label="imicrons home"
          className="relative z-10 flex h-12 w-40 shrink-0 items-center sm:w-44"
        >
          <BrandLogo className="h-12 w-auto" />
        </Link>

        <nav className="ml-auto hidden items-center gap-1 rounded-full border border-forest/10 bg-white/65 p-1 shadow-[0_14px_40px_rgba(7,20,17,0.06)] ring-1 ring-white/70 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.replace("#", "");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-extrabold transition ${
                  isActive ? "text-forest" : "text-forest/65 hover:text-forest"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-full bg-mint/70"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-3 lg:flex">
          <ButtonLink href={phoneHref} variant="secondary" className="gap-2 shadow-[0_12px_30px_rgba(7,20,17,0.06)]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </ButtonLink>
          <ButtonLink href="#register">Apply Now</ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="ml-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-forest/10 bg-white/85 text-forest shadow-soft transition hover:bg-mint/40 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-4 mb-4 grid gap-2 rounded-[1.75rem] border border-white/70 bg-white/92 p-3 shadow-glow backdrop-blur-2xl sm:mx-auto sm:w-[min(520px,calc(100%_-_32px))] lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-extrabold text-forest/75 transition hover:bg-mint/45 hover:text-forest"
              >
                {link.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <ButtonLink href={phoneHref} variant="secondary" onClick={() => setOpen(false)}>
                Call
              </ButtonLink>
              <ButtonLink href="#register" onClick={() => setOpen(false)}>
                Apply
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
