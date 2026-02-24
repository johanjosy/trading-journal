"use client";

import { useState } from "react";
import { supabase, Entry } from "@/lib/supabase";
import { exportToJSON } from "@/utils/export";
import { ArrowLeft, Download, Cloud, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface AccountPanelProps {
  onBack: () => void;
}

export default function AccountPanel({ onBack }: AccountPanelProps) {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    const { data } = await supabase
      .from("entries")
      .select("*")
      .order("created_at", { ascending: false });

    if (data && data.length > 0) {
      exportToJSON(data as Entry[]);
    } else {
      alert("No entries to export.");
    }
    setExporting(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <h2 className="text-lg font-light text-ink mb-8">Account</h2>

      <div className="space-y-3">
        <button
          onClick={handleExport}
          disabled={exporting}
          className="w-full flex items-center gap-4 px-4 py-4 rounded-xl bg-surface
                     hover:bg-faint/60 transition-colors duration-200 text-left"
        >
          {exporting ? (
            <Loader2 className="w-5 h-5 text-muted animate-spin" />
          ) : (
            <Download className="w-5 h-5 text-muted/60" />
          )}
          <div>
            <p className="text-sm text-ink">Export Entries</p>
            <p className="text-xs text-muted/50 mt-0.5">Download as JSON file</p>
          </div>
        </button>

        <div className="w-full flex items-center gap-4 px-4 py-4 rounded-xl bg-surface/60 opacity-50">
          <Cloud className="w-5 h-5 text-muted/40" />
          <div>
            <p className="text-sm text-muted">Cloud Sync</p>
            <p className="text-xs text-muted/40 mt-0.5">Coming soon</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}