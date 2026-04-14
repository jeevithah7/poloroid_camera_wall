import { hasSupabaseConfig, supabase } from "@/lib/supabase";

export function downloadImage(src: string) {
  const link = document.createElement("a");
  link.href = src;
  link.download = `polaroid-${Date.now()}.png`;
  link.click();
}

export async function shareImage(src: string) {
  if (navigator.share) {
    try {
      await navigator.share({ title: "Polaroid Memory", text: "Check this memory!", url: src });
      return;
    } catch {
      // fall through to clipboard
    }
  }

  try {
    await navigator.clipboard.writeText(src);
    alert("Share link copied to clipboard!");
  } catch {
    alert("Unable to share this memory.");
  }
}

export async function deleteFromSupabaseIfOnline(src: string) {
  if (!hasSupabaseConfig() || !supabase) return;
  // If URLs map to storage in later phases, parse and remove the object path here.
  if (!src.includes("/storage/v1/object/public/")) return;
}
