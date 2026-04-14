"use client";

import Image from "next/image";
import { useState } from "react";
import { deleteFromSupabaseIfOnline, downloadImage, shareImage } from "@/lib/photoActions";

type PhotoCardProps = {
  id: string;
  src: string;
  caption: string;
  className?: string;
  onDelete: (id: string) => void;
  onAddToWall: (src: string, caption: string) => void;
  onUpdateCaption: (id: string, caption: string) => void;
};

export function PhotoCard({ id, src, caption, className, onDelete, onAddToWall, onUpdateCaption }: PhotoCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [draftCaption, setDraftCaption] = useState(caption);
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });
  const [pressTimer, setPressTimer] = useState<number | null>(null);

  const openMenu = (x: number, y: number) => {
    setMenuPos({ x, y });
    setMenuOpen(true);
  };

  return (
    <article
      className={`relative y2k-border bg-white p-2 ${className ?? ""}`}
      onContextMenu={(e) => {
        e.preventDefault();
        openMenu(e.clientX, e.clientY);
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        const id = window.setTimeout(() => openMenu(touch.clientX, touch.clientY), 450);
        setPressTimer(id);
      }}
      onTouchEnd={() => {
        if (pressTimer) window.clearTimeout(pressTimer);
      }}
    >
      <button
        type="button"
        className="w-full text-left"
        onClick={(e) => {
          const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
          openMenu(rect.left + 40, rect.top + 40);
        }}
      >
        <Image src={src} alt={caption || "Memory photo"} width={420} height={420} unoptimized className="aspect-square w-full object-cover" />
      </button>

      {editOpen ? (
        <input
          value={draftCaption}
          onChange={(e) => setDraftCaption(e.target.value)}
          onBlur={() => {
            onUpdateCaption(id, draftCaption.trim());
            setEditOpen(false);
          }}
          autoFocus
          className="mt-2 w-full border-b border-zinc-400 bg-transparent text-xs font-mono"
        />
      ) : (
        <p className="mt-2 truncate font-mono text-xs">{caption || "untitled memory"}</p>
      )}

      {menuOpen && (
        <>
          <button type="button" className="fixed inset-0 z-40 bg-transparent" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
          <div className="fixed z-50 w-52 y2k-border bg-white p-1 text-sm" style={{ left: menuPos.x, top: menuPos.y }}>
            <button type="button" className="w-full px-2 py-1 text-left hover:bg-[#eef7ff]" onClick={() => downloadImage(src)}>
              📥 Download
            </button>
            <button
              type="button"
              className="w-full px-2 py-1 text-left hover:bg-[#eef7ff]"
              onClick={() => {
                setEditOpen(true);
                setMenuOpen(false);
              }}
            >
              ✏️ Edit Caption
            </button>
            <button
              type="button"
              className="w-full px-2 py-1 text-left hover:bg-[#eef7ff]"
              onClick={async () => {
                if (!window.confirm("Delete this memory?")) return;
                await deleteFromSupabaseIfOnline(src);
                onDelete(id);
                setMenuOpen(false);
              }}
            >
              🗑️ Delete
            </button>
            <button
              type="button"
              className="w-full px-2 py-1 text-left hover:bg-[#eef7ff]"
              onClick={() => {
                onAddToWall(src, draftCaption);
                setMenuOpen(false);
              }}
            >
              📌 Add to Wall
            </button>
            <button type="button" className="w-full px-2 py-1 text-left hover:bg-[#eef7ff]" onClick={() => shareImage(src)}>
              🔗 Share
            </button>
          </div>
        </>
      )}
    </article>
  );
}
