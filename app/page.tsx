"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useJournalStore } from "@/hooks/useJournalStore";
import LaunchScreen from "@/components/LaunchScreen";
import JournalFlow from "@/components/JournalFlow";
import Menu from "@/components/Menu";

export default function Home() {
  const { isFlowActive, setFlowActive, setStep } = useJournalStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStart = () => {
    setStep(0);
    setFlowActive(true);
  };

  if (!mounted) {
    return (
      <div className="fixed inset-0 bg-white" />
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Menu />

      <AnimatePresence mode="wait">
        {isFlowActive ? (
          <JournalFlow key="flow" />
        ) : (
          <LaunchScreen key="launch" onStart={handleStart} />
        )}
      </AnimatePresence>
    </main>
  );
}