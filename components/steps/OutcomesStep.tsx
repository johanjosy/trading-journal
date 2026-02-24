"use client";

import { useJournalStore, TradeOutcome } from "@/hooks/useJournalStore";
import { motion } from "framer-motion";

interface OutcomesStepProps {
  onNext: () => void;
}

export default function OutcomesStep({ onNext }: OutcomesStepProps) {
  const { tradeCount, outcomes, setOutcome } = useJournalStore();

  const allSelected = outcomes.length === tradeCount && outcomes.every((o) => o !== null);

  return (
    <div className="flex flex-col h-full px-6 pt-8 pb-6">
      <p className="text-sm text-muted mb-8 font-light text-center">
        Mark each trade
      </p>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {Array.from({ length: tradeCount }, (_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            className="flex items-center justify-between py-3 border-b border-faint/50"
          >
            <span className="text-sm text-muted font-light">Trade {i + 1}</span>

            <div className="flex gap-3">
              <OutcomeButton
                label="Win"
                active={outcomes[i] === "win"}
                variant="win"
                onClick={() => setOutcome(i, outcomes[i] === "win" ? null : "win")}
              />
              <OutcomeButton
                label="Loss"
                active={outcomes[i] === "loss"}
                variant="loss"
                onClick={() => setOutcome(i, outcomes[i] === "loss" ? null : "loss")}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={onNext}
          disabled={!allSelected}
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

function OutcomeButton({
  label,
  active,
  variant,
  onClick,
}: {
  label: string;
  active: boolean;
  variant: "win" | "loss";
  onClick: () => void;
}) {
  const activeStyles =
    variant === "win"
      ? "bg-emerald-50 border-emerald-400 text-emerald-700"
      : "bg-red-50 border-red-400 text-red-700";

  const inactiveStyles = "bg-white border-faint text-muted";

  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 active:scale-95
        ${active ? activeStyles : inactiveStyles}`}
    >
      {label}
    </button>
  );
}