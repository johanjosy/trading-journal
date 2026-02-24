import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TradeOutcome = "win" | "loss" | null;

interface JournalState {
  // Current step
  step: number;
  setStep: (step: number) => void;

  // Journal text
  journalText: string;
  setJournalText: (text: string) => void;

  // Trade count
  tradeCount: number;
  setTradeCount: (count: number) => void;

  // Trade outcomes
  outcomes: TradeOutcome[];
  setOutcome: (index: number, outcome: TradeOutcome) => void;
  initOutcomes: (count: number) => void;

  // Screenshots & links
  screenshots: string[];
  addScreenshot: (url: string) => void;
  removeScreenshot: (index: number) => void;
  tradingviewLinks: string[];
  addTradingviewLink: (link: string) => void;
  removeTradingviewLink: (index: number) => void;

  // Entry started timestamp
  entryStarted: string | null;

  // Reset
  resetJournal: () => void;

  // Flow active
  isFlowActive: boolean;
  setFlowActive: (active: boolean) => void;
}

const initialState = {
  step: 0,
  journalText: "",
  tradeCount: 0,
  outcomes: [] as TradeOutcome[],
  screenshots: [] as string[],
  tradingviewLinks: [] as string[],
  entryStarted: null as string | null,
  isFlowActive: false,
};

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setStep: (step) => set({ step }),

      setJournalText: (text) => set({ journalText: text }),

      setTradeCount: (count) => set({ tradeCount: Math.max(0, count) }),

      setOutcome: (index, outcome) =>
        set((state) => {
          const newOutcomes = [...state.outcomes];
          newOutcomes[index] = outcome;
          return { outcomes: newOutcomes };
        }),

      initOutcomes: (count) =>
        set({
          outcomes: Array.from({ length: count }, () => null),
        }),

      addScreenshot: (url) =>
        set((state) => ({
          screenshots: [...state.screenshots, url],
        })),

      removeScreenshot: (index) =>
        set((state) => ({
          screenshots: state.screenshots.filter((_, i) => i !== index),
        })),

      addTradingviewLink: (link) =>
        set((state) => ({
          tradingviewLinks: [...state.tradingviewLinks, link],
        })),

      removeTradingviewLink: (index) =>
        set((state) => ({
          tradingviewLinks: state.tradingviewLinks.filter((_, i) => i !== index),
        })),

      resetJournal: () => set({ ...initialState }),

      setFlowActive: (active) =>
        set({
          isFlowActive: active,
          entryStarted: active ? new Date().toISOString() : null,
        }),
    }),
    {
      name: "trading-journal-draft",
    }
  )
);