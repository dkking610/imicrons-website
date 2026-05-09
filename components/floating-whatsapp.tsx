"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { whatsappHref } from "@/lib/content";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp imicrons"
      initial={{ opacity: 0, scale: 0.9, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.3 }}
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#128c7e] text-white shadow-glow transition hover:-translate-y-1 hover:bg-teal sm:right-5"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </motion.a>
  );
}
