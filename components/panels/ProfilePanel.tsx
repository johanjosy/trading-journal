"use client";

import { useState, useEffect } from "react";
import { supabase, Profile } from "@/lib/supabase";
import { ArrowLeft, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface ProfilePanelProps {
  onBack: () => void;
}

export default function ProfilePanel({ onBack }: ProfilePanelProps) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [level, setLevel] = useState<string>("beginner");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .limit(1)
      .single();

    if (data) {
      setProfile(data);
      setName(data.name || "");
      setLevel(data.experience_level || "beginner");
    }
    setLoading(false);
  };

  const saveProfile = async () => {
    setSaving(true);
    if (profile) {
      await supabase
        .from("profiles")
        .update({ name, experience_level: level })
        .eq("id", profile.id);
    } else {
      await supabase
        .from("profiles")
        .insert({ name, experience_level: level });
    }
    setSaving(false);
  };

  const levels = ["beginner", "intermediate", "advanced"];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-5 h-5 text-muted animate-spin" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <h2 className="text-lg font-light text-ink mb-8">Profile</h2>

      <div className="space-y-6">
        <div>
          <label className="text-xs text-muted/60 uppercase tracking-wide block mb-2">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink
                       placeholder:text-muted/30 focus:outline-none focus:ring-1 focus:ring-faint"
          />
        </div>

        <div>
          <label className="text-xs text-muted/60 uppercase tracking-wide block mb-3">
            Experience Level
          </label>
          <div className="flex gap-2">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`flex-1 py-2.5 text-xs font-medium rounded-xl border transition-all duration-200
                  ${
                    level === l
                      ? "bg-ink text-white border-ink"
                      : "bg-white text-muted border-faint hover:border-muted/30"
                  }`}
              >
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={saveProfile}
          disabled={saving}
          className="w-full py-3 text-sm font-medium text-white bg-ink rounded-xl
                     disabled:opacity-50 transition-all duration-200 hover:bg-ink/80 active:scale-[0.98]"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </motion.div>
  );
}