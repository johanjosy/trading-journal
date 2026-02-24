"use client";

import { useRef, useEffect } from "react";
import { useJournalStore } from "@/hooks/useJournalStore";

interface TradeCountStepProps {
  onNext: () => void;
}

export default function TradeCountStep({ onNext }: TradeCountStepProps) {
  const { tradeCount, setTradeCount, initOutcomes } = useJournalStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 400);
  }, []);

  const handleNext = () => {
    initOutcomes(tradeCount);
    onNext();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tradeCount > 0) {
      handleNext();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full px-6">
      <p className="text-sm text-muted mb-12 font-light">How many trades today?</p>

      <input
        ref={inputRef}
        type="number"
        inputMode="numeric"
        min={0}
        max={50}
        value={tradeCount || ""}
        onChange={(e) => setTradeCount(parseInt(e.target.value) || 0)}
        onKeyDown={handleKeyDown}
        className="text-6xl sm:text-7xl font-light text-center text-ink bg-transparent w-32
                   border-b-2 border-faint focus:border-ink transition-colors duration-300
                   focus:outline-none pb-2"
        placeholder="0"
        autoFocus
      />

      <div className="mt-16">
        <button
          onClick={handleNext}
          disabled={tradeCount <= 0}
          className="px-6 py-2.5 text-sm font-medium text-white bg-ink rounded-full
                     disabled:opacity-20 disabled:cursor-not-allowed
                     transition-all duration-200 hover:bg-ink/80 active:scale-95"
        >
          Next
        </button>
      </div>
    </div>
  );
}