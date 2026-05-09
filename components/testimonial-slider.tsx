"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { testimonials } from "@/lib/content";

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (direction: number) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur md:p-8">
      <div className="absolute right-8 top-8 hidden h-20 w-20 rounded-full bg-mint/60 md:block" />
      <Quote className="mb-6 h-9 w-9 text-teal" aria-hidden="true" />

      <AnimatePresence mode="wait">
        <motion.article
          key={active.name}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.28 }}
          className="min-h-[260px]"
        >
          <p className="text-xl font-semibold leading-relaxed text-forest md:text-2xl">"{active.quote}"</p>
          <div className="mt-8 flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-lg font-black text-white">
              {active.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <div>
              <h3 className="text-base font-black text-ink">{active.name}</h3>
              <p className="text-sm font-bold text-forest/55">{active.role}</p>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2" aria-label="Testimonial slides">
          {testimonials.map((item, itemIndex) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show testimonial ${itemIndex + 1}`}
              aria-pressed={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
              className={`h-2.5 rounded-full transition-all ${
                itemIndex === index ? "w-8 bg-teal" : "w-2.5 bg-forest/20 hover:bg-forest/40"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-forest/10 bg-white text-forest transition hover:-translate-y-0.5 hover:bg-mint/40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-forest/10 bg-white text-forest transition hover:-translate-y-0.5 hover:bg-mint/40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
