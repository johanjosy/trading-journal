"use client";

import { useState, useEffect } from "react";
import { supabase, Entry } from "@/lib/supabase";
import { ArrowLeft, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  getDay,
  isToday,
} from "date-fns";

interface CalendarPanelProps {
  onBack: () => void;
  onClose: () => void;
}

export default function CalendarPanel({ onBack, onClose }: CalendarPanelProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [entryDates, setEntryDates] = useState<Set<string>>(new Set());
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingEntry, setLoadingEntry] = useState(false);

  useEffect(() => {
    loadEntryDates();
  }, [currentMonth]);

  const loadEntryDates = async () => {
    setLoading(true);
    const start = format(startOfMonth(currentMonth), "yyyy-MM-dd");
    const end = format(endOfMonth(currentMonth), "yyyy-MM-dd");

    const { data } = await supabase
      .from("entries")
      .select("entry_date")
      .gte("entry_date", start)
      .lte("entry_date", end);

    if (data) {
      setEntryDates(new Set(data.map((d) => d.entry_date)));
    }
    setLoading(false);
  };

  const loadEntry = async (dateStr: string) => {
    setLoadingEntry(true);
    setSelectedEntry(null);

    const { data } = await supabase
      .from("entries")
      .select("*")
      .eq("entry_date", dateStr)
      .single();

    if (data) {
      setSelectedEntry(data as Entry);
    }
    setLoadingEntry(false);
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDay = getDay(monthStart);
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
      <button
        onClick={selectedEntry ? () => setSelectedEntry(null) : onBack}
        className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        {selectedEntry ? "Calendar" : "Back"}
      </button>

      <AnimatePresence mode="wait">
        {selectedEntry ? (
          <motion.div
            key="entry"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <EntryDetail entry={selectedEntry} />
          </motion.div>
        ) : (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="p-2 rounded-lg hover:bg-surface transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-muted" />
              </button>
              <h2 className="text-sm font-medium text-ink">
                {format(currentMonth, "MMMM yyyy")}
              </h2>
              <button
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="p-2 rounded-lg hover:bg-surface transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-muted" />
              </button>
            </div>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 mb-2">
              {weekDays.map((d) => (
                <div key={d} className="text-center text-[10px] text-muted/40 py-1">
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-5 h-5 text-muted animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-7 gap-1">
                {/* Empty cells for offset */}
                {Array.from({ length: startDay }, (_, i) => (
                  <div key={`empty-${i}`} />
                ))}

                {days.map((day) => {
                  const dateStr = format(day, "yyyy-MM-dd");
                  const hasEntry = entryDates.has(dateStr);
                  const today = isToday(day);

                  return (
                    <button
                      key={dateStr}
                      onClick={() => hasEntry && loadEntry(dateStr)}
                      disabled={!hasEntry}
                      className={`aspect-square flex flex-col items-center justify-center rounded-lg
                        text-xs transition-all duration-150 relative
                        ${hasEntry ? "cursor-pointer hover:bg-surface" : "cursor-default"}
                        ${today ? "font-semibold text-ink" : "text-muted/60"}
                        ${hasEntry ? "text-ink font-medium" : ""}
                      `}
                    >
                      {format(day, "d")}
                      {hasEntry && (
                        <div className="w-1 h-1 rounded-full bg-emerald-400 mt-0.5 absolute bottom-1.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {loadingEntry && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-5 h-5 text-muted animate-spin" />
        </div>
      )}
    </motion.div>
  );
}

function EntryDetail({ entry }: { entry: Entry }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-muted/50 mb-1">
          {format(new Date(entry.entry_date + "T00:00:00"), "EEEE, MMMM d, yyyy")}
        </p>
      </div>

      {entry.journal_text && (
        <div>
          <p className="text-xs text-muted/40 uppercase tracking-wide mb-2">Journal</p>
          <p className="text-sm text-ink font-light leading-relaxed whitespace-pre-wrap">
            {entry.journal_text}
          </p>
        </div>
      )}

      <div className="flex gap-6">
        <div>
          <p className="text-xs text-muted/40 uppercase tracking-wide mb-1">Trades</p>
          <p className="text-2xl font-light text-ink">{entry.trade_count}</p>
        </div>
        <div>
          <p className="text-xs text-muted/40 uppercase tracking-wide mb-1">Wins</p>
          <p className="text-2xl font-light text-emerald-600">{entry.wins}</p>
        </div>
        <div>
          <p className="text-xs text-muted/40 uppercase tracking-wide mb-1">Losses</p>
          <p className="text-2xl font-light text-red-500">{entry.losses}</p>
        </div>
      </div>

      {entry.screenshots && entry.screenshots.length > 0 && (
        <div>
          <p className="text-xs text-muted/40 uppercase tracking-wide mb-2">Screenshots</p>
          <div className="space-y-2">
            {entry.screenshots.map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <img
                  src={url}
                  alt={`Screenshot ${i + 1}`}
                  className="w-full rounded-xl border border-faint"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {entry.tradingview_links && entry.tradingview_links.length > 0 && (
        <div>
          <p className="text-xs text-muted/40 uppercase tracking-wide mb-2">TradingView Links</p>
          <div className="space-y-1">
            {entry.tradingview_links.map((link, i) => (
              <a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-blue-500 hover:underline truncate"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}