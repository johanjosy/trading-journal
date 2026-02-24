"use client";

import { useEffect, useRef } from "react";
import { useJournalStore } from "@/hooks/useJournalStore";
import { useAutoSave } from "@/hooks/useAutoSave";
import { format } from "date-fns";

interface JournalStepProps {
  onNext: () => void;
}

export default function JournalStep({ onNext }: JournalStepProps) {
  const { journalText, setJournalText } = useJournalStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useAutoSave(journalText, setJournalText, 500);

  useEffect(() => {
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 400);
  }, []);

  const today = format(new Date(), "EEEE, MMMM d");
  const time = format(new Date(), "h:mm a");

  return (
    <div className="flex flex-col h-full px-6 pt-8 pb-6">
      <div className="mb-6">
        <p className="text-xs text-muted tracking-wide">{today}</p>
        <p className="text-xs text-muted/60 mt-1">{time}</p>
      </div>

      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          placeholder="What happened today..."
          className="w-full h-full bg-transparent text-ink text-lg font-light leading-relaxed placeholder:text-faint focus:outline-none"
          autoFocus
        />
      </div>

      <div className="flex justify-between items-center pt-4">
        <p className="text-xs text-muted/40">
          {journalText.length > 0 ? `${journalText.split(/\s+/).filter(Boolean).length} words` : ""}
        </p>
        <button
          onClick={onNext}
          disabled={journalText.trim().length === 0}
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