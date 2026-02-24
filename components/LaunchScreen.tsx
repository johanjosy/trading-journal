"use client";

import { motion } from "framer-motion";

interface LaunchScreenProps {
  onStart: () => void;
}

export default function LaunchScreen({ onStart }: LaunchScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-white cursor-pointer select-none z-50"
      onClick={onStart}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.p
        className="text-xs tracking-[0.3em] uppercase text-muted mb-16 font-light"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        Trading Journal
      </motion.p>

      <motion.h1
        className="text-2xl sm:text-3xl md:text-4xl font-light text-ink text-center px-8 leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        Win or loss, write it down.
      </motion.h1>

      <motion.p
        className="mt-16 text-xs text-muted/50 animate-pulse-soft"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        tap anywhere to begin
      </motion.p>
    </motion.div>
  );
}