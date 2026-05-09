"use client";

import { motion } from "framer-motion";

type AnimatedCounterProps = {
  value: number;
  suffix: string;
};

export function AnimatedCounter({ value, suffix }: AnimatedCounterProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35 }}
    >
      {value}
      {suffix}
    </motion.span>
  );
}
