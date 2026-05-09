"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { ButtonLink } from "./button-link";
import { AnimatedCounter } from "./animated-counter";
import { phoneHref, stats, whatsappHref } from "@/lib/content";

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="home" className="relative isolate overflow-hidden bg-premium-radial pt-28 md:pt-32">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(15,118,110,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(15,118,110,0.055)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="absolute inset-x-0 top-20 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.72),transparent_66%)]" />
      <div className="absolute left-1/2 top-28 -z-10 h-px w-[68rem] -translate-x-1/2 bg-gradient-to-r from-transparent via-teal/25 to-transparent" />
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { y: [0, -18, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-32 -z-10 h-44 w-44 rounded-full bg-gold/20 blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { y: [0, 18, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-[5%] -z-10 h-52 w-52 rounded-full bg-teal/10 blur-3xl"
      />

      <div className="mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-[1180px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:px-0 lg:py-20">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-teal/15 bg-white/78 px-3 py-2 text-center text-[0.68rem] font-black uppercase tracking-[0.08em] text-teal shadow-sm ring-1 ring-white/70 backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.18em]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Registrations open - Limited seats
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="max-w-full text-balance font-display text-[2.15rem] font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl sm:leading-[0.98] sm:tracking-[-0.035em] md:text-6xl lg:max-w-4xl lg:text-[5.15rem] lg:leading-[0.94] lg:tracking-[-0.052em]"
          >
            Build job-ready tech skills through practical software internships.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-2xl text-base leading-7 text-forest/72 sm:mt-6 sm:text-lg sm:leading-8 md:text-[1.18rem]"
          >
            1 to 6 months of practical, hands-on training with real industry projects at imicrons,
            Krishnankovil. Get job-ready with expert mentorship, portfolio building, interview preparation,
            and placement support.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <ButtonLink href="#register" size="lg" className="w-full gap-2 sm:w-auto">
              Start Your Journey <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#programs" variant="secondary" size="lg" className="w-full sm:w-auto">
              Explore Programs
            </ButtonLink>
            <ButtonLink href={whatsappHref} variant="ghost" size="lg" target="_blank" rel="noopener noreferrer" className="w-full gap-2 sm:w-auto">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </ButtonLink>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 grid gap-3 sm:grid-cols-3"
            aria-label="Program highlights"
          >
            {stats.map((item) => (
              <div key={item.label} className="rounded-[1.6rem] border border-white/80 bg-white/76 p-5 shadow-soft ring-1 ring-teal/5 backdrop-blur">
                <dt className="font-display text-3xl font-black text-teal">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </dt>
                <dd className="mt-1 text-sm font-extrabold text-forest/65">{item.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-teal/18 via-white to-gold/18 blur-2xl" />
          <div className="relative min-w-0 overflow-hidden rounded-[2.15rem] border border-white/75 bg-white/78 p-4 shadow-glow ring-1 ring-teal/5 backdrop-blur-xl sm:p-5 md:p-7">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/18" />
            <div className="relative grid min-h-56 place-items-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-white via-pearl to-mint/40 p-5 sm:min-h-64 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_25%,rgba(15,118,110,0.12),transparent_28%),radial-gradient(circle_at_78%_72%,rgba(199,146,43,0.16),transparent_32%)]" />
              <BrandLogo className="relative h-auto w-56 drop-shadow-2xl sm:w-72 md:w-80" showTagline />
            </div>
            <div className="mt-6">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-gold">Software Internship Program</p>
              <h2 className="font-display text-3xl font-black leading-tight tracking-[-0.035em] text-ink">
                From learning to real project experience.
              </h2>
              <ul className="mt-5 grid gap-3">
                {[
                  "Practical coding from day one",
                  "Real industry project exposure",
                  "Resume, portfolio, and interview support",
                  "Offer letter and completion certificate"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-extrabold text-forest/75">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={phoneHref}
                className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-forest px-5 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-teal"
              >
                Call Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
