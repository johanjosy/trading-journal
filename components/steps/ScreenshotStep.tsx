"use client";

import { useState, useRef } from "react";
import { useJournalStore } from "@/hooks/useJournalStore";
import { uploadScreenshot } from "@/lib/storage";
import { Upload, Link, X, Loader2, Image as ImageIcon } from "lucide-react";

interface ScreenshotStepProps {
  onNext: () => void;
}

export default function ScreenshotStep({ onNext }: ScreenshotStepProps) {
  const {
    screenshots,
    addScreenshot,
    removeScreenshot,
    tradingviewLinks,
    addTradingviewLink,
    removeTradingviewLink,
  } = useJournalStore();

  const [linkInput, setLinkInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    for (const file of Array.from(files)) {
      const url = await uploadScreenshot(file);
      if (url) {
        addScreenshot(url);
      }
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAddLink = () => {
    const trimmed = linkInput.trim();
    if (trimmed && (trimmed.startsWith("http") || trimmed.includes("tradingview"))) {
      addTradingviewLink(trimmed);
      setLinkInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddLink();
    }
  };

  return (
    <div className="flex flex-col h-full px-6 pt-8 pb-6">
      <p className="text-sm text-muted mb-8 font-light text-center">
        Add screenshots or TradingView links
      </p>

      <div className="flex-1 overflow-y-auto space-y-6">
        {/* Upload Area */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-faint rounded-2xl p-8 flex flex-col items-center
                     justify-center cursor-pointer hover:border-muted/30 transition-colors duration-200"
        >
          {uploading ? (
            <Loader2 className="w-6 h-6 text-muted animate-spin" />
          ) : (
            <>
              <Upload className="w-6 h-6 text-muted/40 mb-2" />
              <p className="text-xs text-muted/60">Tap to upload screenshot</p>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        {/* Uploaded Screenshots */}
        {screenshots.length > 0 && (
          <div className="space-y-2">
            {screenshots.map((url, i) => (
              <div key={i} className="flex items-center gap-3 py-2 px-3 bg-surface rounded-xl">
                <ImageIcon className="w-4 h-4 text-muted/60 flex-shrink-0" />
                <span className="text-xs text-muted truncate flex-1">
                  Screenshot {i + 1}
                </span>
                <button
                  onClick={() => removeScreenshot(i)}
                  className="text-muted/40 hover:text-muted transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TradingView Link Input */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2 border border-faint rounded-xl px-3 py-2.5
                           focus-within:border-muted/40 transition-colors">
              <Link className="w-4 h-4 text-muted/40 flex-shrink-0" />
              <input
                type="url"
                value={linkInput}
                onChange={(e) => setLinkInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Paste TradingView link"
                className="flex-1 bg-transparent text-sm text-ink placeholder:text-muted/30 focus:outline-none"
              />
            </div>
            <button
              onClick={handleAddLink}
              disabled={!linkInput.trim()}
              className="px-4 py-2.5 text-xs font-medium text-white bg-ink rounded-xl
                         disabled:opacity-20 transition-all active:scale-95"
            >
              Add
            </button>
          </div>

          {/* Added links */}
          {tradingviewLinks.map((link, i) => (
            <div key={i} className="flex items-center gap-3 py-2 px-3 bg-surface rounded-xl">
              <Link className="w-4 h-4 text-muted/60 flex-shrink-0" />
              <span className="text-xs text-muted truncate flex-1">{link}</span>
              <button
                onClick={() => removeTradingviewLink(i)}
                className="text-muted/40 hover:text-muted transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4">
        <button
          onClick={onNext}
          className="text-xs text-muted/50 hover:text-muted transition-colors"
        >
          Skip
        </button>
        <button
          onClick={onNext}
          className="px-6 py-2.5 text-sm font-medium text-white bg-ink rounded-full
                     transition-all duration-200 hover:bg-ink/80 active:scale-95"
        >
          Finish
        </button>
      </div>
    </div>
  );
}