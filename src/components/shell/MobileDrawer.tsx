"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCameraStore } from "@/store/useCameraStore";
import { supabase } from "@/lib/supabase";

export function MobileDrawer() {
  const router = useRouter();
  const memoriesFolders = useCameraStore((s) => s.memoriesFolders);
  const setActiveFolderId = useCameraStore((s) => s.setActiveFolderId);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen((v) => !v);
    window.addEventListener("pmw:toggle-drawer", handler as EventListener);
    return () => window.removeEventListener("pmw:toggle-drawer", handler as EventListener);
  }, []);

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setOpen(false);
    router.push("/");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/20"
            onClick={() => setOpen(false)}
            aria-label="Close drawer backdrop"
          />
          <motion.aside
            className="scanlines absolute left-0 top-0 h-full w-[280px] y2k-border bg-white p-3"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
          >
            <div className="flex items-center justify-between">
              <p className="pixel-text text-3xl">POLAROID.WALL</p>
              <button
                type="button"
                className="y2k-border bg-[var(--y2k-pink)] px-2 py-1"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="my-3 h-[2px] bg-[var(--y2k-border)]" />

            <nav className="space-y-2">
              <Link href="/" className="block w-full y2k-border bg-white px-2 py-2 text-left" onClick={() => setOpen(false)}>
                🏠 Home
              </Link>
              <Link href="/cameras" className="block w-full y2k-border bg-white px-2 py-2 text-left" onClick={() => setOpen(false)}>
                📷 Cameras
              </Link>
              <Link href="/gallery" className="block w-full y2k-border bg-white px-2 py-2 text-left" onClick={() => setOpen(false)}>
                🖼 Gallery
              </Link>
              <div className="y2k-border bg-white px-2 py-2 text-left">📁 Wall Folder</div>
              {memoriesFolders.map((folder) => (
                <button
                  key={folder.id}
                  type="button"
                  className="w-full y2k-border bg-white px-2 py-2 text-left"
                  onClick={() => {
                    setActiveFolderId(folder.id);
                    setOpen(false);
                    router.push("/walls");
                  }}
                >
                  └ {folder.name}
                </button>
              ))}
            </nav>

            <div className="my-3 h-[2px] bg-[var(--y2k-border)]" />

            <div className="space-y-2">
              <div className="y2k-border bg-white px-2 py-2 text-sm">👤 @username</div>
              <Link href="/settings" className="block w-full y2k-border bg-white px-2 py-2 text-left" onClick={() => setOpen(false)}>
                ⚙️ Settings
              </Link>
              <button
                type="button"
                className="w-full y2k-border bg-white px-2 py-2 text-left"
                onClick={signOut}
              >
                🚪 Sign Out
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

