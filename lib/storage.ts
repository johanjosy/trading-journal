import { supabase } from "./supabase";

export async function uploadScreenshot(file: File): Promise<string | null> {
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
  const filePath = `journal/${fileName}`;

  const { error } = await supabase.storage
    .from("screenshots")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error("Upload error:", error);
    return null;
  }

  const { data } = supabase.storage
    .from("screenshots")
    .getPublicUrl(filePath);

  return data.publicUrl;
}