"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getRandomQuote } from "@/utils/motivational";

interface CompletionStepProps {
  onExit: () => void;
}

export default function CompletionStep({ onExit }: CompletionStepProps) {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-white cursor-pointer select-none z-50"
      onClick={onExit}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <svg
          className="w-6 h-6 text-emerald-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>

      <motion.h1
        className="text-2xl sm:text-3xl font-light text-ink mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        See you tomorrow.
      </motion.h1>

      <motion.p
        className="text-sm text-muted/60 font-light italic px-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        {quote}
      </motion.p>

      <motion.p
        className="absolute bottom-12 text-xs text-muted/30 animate-pulse-soft"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        tap anywhere
      </motion.p>
    </motion.div>
  );
}