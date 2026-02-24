"use client";

import { useCallback } from "react";
import { useJournalStore } from "@/hooks/useJournalStore";
import { supabase } from "@/lib/supabase";
import { getTodayString } from "@/utils/motivational";
import StepTransition from "./StepTransition";
import JournalStep from "./steps/JournalStep";
import TradeCountStep from "./steps/TradeCountStep";
import OutcomesStep from "./steps/OutcomesStep";
import ScreenshotStep from "./steps/ScreenshotStep";
import CompletionStep from "./steps/CompletionStep";

export default function JournalFlow() {
  const {
    step,
    setStep,
    journalText,
    tradeCount,
    outcomes,
    screenshots,
    tradingviewLinks,
    resetJournal,
    setFlowActive,
  } = useJournalStore();

  const saveEntry = useCallback(async () => {
    const wins = outcomes.filter((o) => o === "win").length;
    const losses = outcomes.filter((o) => o === "loss").length;
    const today = getTodayString();

    const entryData = {
      journal_text: journalText,
      trade_count: tradeCount,
      wins,
      losses,
      screenshots,
      tradingview_links: tradingviewLinks,
      entry_date: today,
    };

    // Upsert: if entry for today exists, update it; otherwise insert
    const { error } = await supabase
      .from("entries")
      .upsert(entryData, { onConflict: "entry_date" });

    if (error) {
      console.error("Error saving entry:", error);
    }
  }, [journalText, tradeCount, outcomes, screenshots, tradingviewLinks]);

  const nextStep = useCallback(async () => {
    if (step === 3) {
      // Save before showing completion
      await saveEntry();
    }
    setStep(step + 1);
  }, [step, setStep, saveEntry]);

  const handleExit = useCallback(() => {
    resetJournal();
    setFlowActive(false);
  }, [resetJournal, setFlowActive]);

  const renderStep = () => {
    switch (step) {
      case 0:
        return <JournalStep onNext={nextStep} />;
      case 1:
        return <TradeCountStep onNext={nextStep} />;
      case 2:
        return <OutcomesStep onNext={nextStep} />;
      case 3:
        return <ScreenshotStep onNext={nextStep} />;
      case 4:
        return <CompletionStep onExit={handleExit} />;
      default:
        return <JournalStep onNext={nextStep} />;
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-40">
      {/* Step indicator - ultra minimal */}
      {step < 4 && (
        <div className="fixed top-5 left-5 z-50">
          <span className="text-[10px] text-muted/30 font-mono">
            {step + 1}/4
          </span>
        </div>
      )}

      <div className="h-full w-full max-w-lg mx-auto">
        <StepTransition stepKey={step}>{renderStep()}</StepTransition>
      </div>
    </div>
  );
}