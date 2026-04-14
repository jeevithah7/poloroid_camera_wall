"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useCameraStore } from "@/store/useCameraStore";
import { supabase } from "@/lib/supabase";
import { Y2KButton } from "@/components/y2k/Y2KButton";

export function Taskbar() {
  const router = useRouter();
  const pathname = usePathname();
  const memoriesFolders = useCameraStore((s) => s.memoriesFolders);
  const setActiveFolderId = useCameraStore((s) => s.setActiveFolderId);
  const [wallsOpen, setWallsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="fixed left-0 right-0 top-0 z-40">
      <div className="y2k-border desktop-wallpaper mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-6xl overflow-visible">
        <div className="flex items-center justify-between gap-2 px-2 py-2">
          <div className="hidden items-center gap-2 md:flex">
            <Link className="y2k-border pixel-text bg-[var(--y2k-cream)] px-3 py-1 text-2xl hover:-translate-y-0.5 transition-transform" href="/">
              🏠 HOME
            </Link>
            <Link className="y2k-border pixel-text bg-[var(--y2k-cream)] px-3 py-1 text-2xl hover:-translate-y-0.5 transition-transform" href="/cameras">
              📷 CAMERAS
            </Link>
            <Link className="y2k-border pixel-text bg-[var(--y2k-cream)] px-3 py-1 text-2xl hover:-translate-y-0.5 transition-transform" href="/gallery">
              🖼 GALLERY
            </Link>

            <div className="relative" onMouseLeave={() => setWallsOpen(false)}>
              <button
                type="button"
                onClick={() => setWallsOpen((v) => !v)}
                className="y2k-border pixel-text bg-[var(--y2k-cream)] px-3 py-1 text-2xl hover:-translate-y-0.5 transition-transform"
              >
                📁 WALL FOLDER ▾
              </button>
              {wallsOpen && (
                <div className="absolute left-0 top-full mt-2 w-64 y2k-border bg-white p-2">
                  {memoriesFolders.map((folder) => (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => {
                        setActiveFolderId(folder.id);
                        router.push("/walls");
                        setWallsOpen(false);
                      }}
                      className="mb-2 w-full y2k-border bg-white px-2 py-2 text-left hover:bg-[#eef7ff]"
                    >
                      📁 {folder.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="y2k-border pixel-text bg-[var(--y2k-cream)] px-3 py-1 text-2xl"
            >
              🏠
            </button>
            <button
              type="button"
              onClick={() => router.push("/cameras")}
              className="y2k-border pixel-text bg-[var(--y2k-cream)] px-3 py-1 text-2xl"
            >
              📷
            </button>
          </div>

          <div className="relative" onMouseLeave={() => setProfileOpen(false)}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              className="y2k-border bg-white px-3 py-1 text-sm hover:bg-[#eef7ff]"
            >
              👤 ▾
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 y2k-border bg-white p-2">
                <Link href="/walls" className="block w-full y2k-border bg-white px-2 py-2 text-left hover:bg-[#eef7ff]">
                  📁 My Walls
                </Link>
                <Link href="/settings" className="mt-2 block w-full y2k-border bg-white px-2 py-2 text-left hover:bg-[#eef7ff]">
                  ⚙️ Settings
                </Link>
                <button
                  type="button"
                  className="mt-2 w-full y2k-border bg-white px-2 py-2 text-left hover:bg-[#eef7ff]"
                  onClick={signOut}
                >
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>

          <div className={`md:hidden ${pathname === "/" ? "block" : "hidden"}`}>
            <Y2KButton variant="ghost" onClick={() => window.dispatchEvent(new CustomEvent("pmw:toggle-drawer"))}>
              ☰
            </Y2KButton>
          </div>
        </div>
      </div>
    </div>
  );
}

