import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Entry = {
  id: string;
  created_at: string;
  journal_text: string;
  trade_count: number;
  wins: number;
  losses: number;
  screenshots: string[];
  tradingview_links: string[];
  entry_date: string;
};

export type Profile = {
  id: string;
  created_at: string;
  name: string;
  experience_level: "beginner" | "intermediate" | "advanced";
};