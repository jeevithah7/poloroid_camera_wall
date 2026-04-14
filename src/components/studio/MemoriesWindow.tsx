"use client";

import Image from "next/image";
import { useState } from "react";
import { PhotoCard } from "@/components/studio/PhotoCard";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { WallTemplate, useCameraStore } from "@/store/useCameraStore";

type BoardItem =
  | { id: string; type: "photo"; src: string; x: number; y: number }
  | { id: string; type: "note"; text: string; x: number; y: number; color: "yellow" | "pink" | "blue" | "mint" }
  | { id: string; type: "sticker"; emoji: string; x: number; y: number };

const templateOptions: WallTemplate[] = [
  "Scrapbook Collage",
  "Clean Grid",
  "Travel Memories",
  "Birthday Wall",
  "Aesthetic Mood Board",
];

const stickers = ["⭐", "🌸", "🎀", "🌈", "💫", "🎞️", "📷", "🍒", "🌻", "💌", "🎵", "☁️", "🌙", "✨", "🦋", "🍓", "🎠", "🧸", "🌷", "💖"];

export function MemoriesWindow() {
  const folders = useCameraStore((s) => s.memoriesFolders);
  const createMemoryFolder = useCameraStore((s) => s.createMemoryFolder);
  const gallery = useCameraStore((s) => s.galleryPhotos);
  const setStage = useCameraStore((s) => s.setStage);
  const setWallName = useCameraStore((s) => s.setWallName);
  const setWallTemplate = useCameraStore((s) => s.setWallTemplate);
  const addPhotoToWall = useCameraStore((s) => s.addPhotoToWall);
  const deleteGalleryPhoto = useCameraStore((s) => s.deleteGalleryPhoto);
  const updatePhotoCaption = useCameraStore((s) => s.updatePhotoCaption);

  const [folderName, setFolderName] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<WallTemplate>("Scrapbook Collage");
  const [boardItems, setBoardItems] = useState<BoardItem[]>([]);

  return (
    <Y2KWindow title="Memories" className="mx-auto w-full max-w-5xl">
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          <section className="y2k-border bg-white p-3">
            <p className="pixel-text text-3xl">Sub folders</p>
            <div className="mt-2 space-y-2">
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  type="button"
                  className="w-full y2k-border bg-[#f8f8ff] px-2 py-1 text-left text-sm hover:bg-[#eef7ff]"
                  onClick={() => {
                    setWallName(folder.name);
                    setWallTemplate(folder.template);
                    setStage("wall");
                  }}
                >
                  📁 {folder.name} <span className="text-xs opacity-70">({folder.template})</span>
                </button>
              ))}
            </div>
          </section>

          <section className="y2k-border bg-white p-3">
            <p className="pixel-text text-3xl">Create memory</p>
            <input
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              placeholder="Memory folder name"
              className="y2k-border mt-2 w-full bg-white px-2 py-1 text-sm"
            />
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value as WallTemplate)}
              className="y2k-border mt-2 w-full bg-white px-2 py-1 text-sm"
            >
              {templateOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <div className="mt-2 flex gap-2">
              <Y2KButton
                onClick={() => {
                  if (!folderName.trim()) return;
                  createMemoryFolder(folderName.trim(), selectedTemplate);
                  setFolderName("");
                }}
              >
                Create
              </Y2KButton>
              <Y2KButton variant="ghost" onClick={() => setStage("templates")}>
                Open Templates
              </Y2KButton>
            </div>
          </section>
        </div>

        <section className="grid gap-3 lg:grid-cols-[1fr_220px]">
          <div className="y2k-border bg-white p-3">
            <div className="flex flex-wrap items-center gap-2">
              <p className="pixel-text text-3xl">Whiteboard</p>
            </div>

            <div
              className="mt-3 y2k-border relative h-[320px] bg-[#f7fbff]"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const src = e.dataTransfer.getData("text/photo-src");
                if (!src) return;
                const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                setBoardItems((prev) => [
                  ...prev,
                  src === "__STICKY__"
                    ? { id: crypto.randomUUID(), type: "note", text: "sticky note", color: "yellow", x: e.clientX - rect.left - 56, y: e.clientY - rect.top - 24 }
                    : src.startsWith("__STICKER__:")
                      ? {
                          id: crypto.randomUUID(),
                          type: "sticker",
                          emoji: src.replace("__STICKER__:", ""),
                          x: e.clientX - rect.left - 14,
                          y: e.clientY - rect.top - 14,
                        }
                      : {
                          id: crypto.randomUUID(),
                          type: "photo",
                          src,
                          x: e.clientX - rect.left - 48,
                          y: e.clientY - rect.top - 48,
                        },
                ]);
              }}
            >
              {boardItems.map((item) => (
                <div key={item.id} className="absolute" style={{ left: item.x, top: item.y }}>
                  {item.type === "photo" && (
                    <Image src={item.src} alt="Board photo" width={96} height={96} unoptimized className="y2k-border h-24 w-24 object-cover bg-white p-1" />
                  )}
                  {item.type === "note" && (
                    <div
                      className={`y2k-border w-28 p-2 text-xs ${
                        item.color === "pink"
                          ? "bg-[#ffdbe5]"
                          : item.color === "blue"
                            ? "bg-[#d8edff]"
                            : item.color === "mint"
                              ? "bg-[#d8ffe8]"
                              : "bg-[#fff7b3]"
                      }`}
                      style={{ resize: "both", overflow: "hidden", minWidth: "100px", minHeight: "80px" }}
                      onDoubleClick={() => {
                        const value = window.prompt("Edit note text", item.text);
                        if (value === null) return;
                        setBoardItems((prev) => prev.map((v) => (v.id === item.id && v.type === "note" ? { ...v, text: value } : v)));
                      }}
                    >
                      <div className="mb-1 flex gap-1">
                        {(["yellow", "pink", "blue", "mint"] as const).map((color) => (
                          <button
                            key={color}
                            type="button"
                            className={`h-3 w-3 rounded-full border ${color === "yellow" ? "bg-[#f9d56e]" : color === "pink" ? "bg-[#f8a5c2]" : color === "blue" ? "bg-[#b8d4e8]" : "bg-[#9cf0ce]"}`}
                            onClick={() =>
                              setBoardItems((prev) => prev.map((v) => (v.id === item.id && v.type === "note" ? { ...v, color } : v)))
                            }
                          />
                        ))}
                      </div>
                      {item.text}
                    </div>
                  )}
                  {item.type === "sticker" && <div className="text-3xl">{item.emoji}</div>}
                </div>
              ))}
            </div>
          </div>

          <aside className="y2k-border bg-white p-3">
            <p className="pixel-text text-3xl">Palette</p>
            <div className="mt-2 space-y-2">
              <button
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData("text/photo-src", "__STICKY__")}
                className="y2k-border w-full bg-[#fff7b3] px-2 py-2 text-left text-xs"
              >
                Sticky note (drag)
              </button>
              <div className="grid grid-cols-5 gap-1">
                {stickers.map((emoji) => (
                  <span
                    key={emoji}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("text/photo-src", `__STICKER__:${emoji}`)}
                    className="y2k-border cursor-grab bg-white px-1 py-1 text-center text-xl"
                  >
                    {emoji}
                  </span>
                ))}
              </div>
            </div>
            <p className="pixel-text mt-3 text-2xl">Gallery</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {gallery.slice(0, 8).map((photo) => (
                <div
                  key={photo.id}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("text/photo-src", photo.src)}
                >
                  <PhotoCard
                    id={photo.id}
                    src={photo.src}
                    caption={photo.caption}
                    onDelete={deleteGalleryPhoto}
                    onUpdateCaption={updatePhotoCaption}
                    onAddToWall={(src, caption) => addPhotoToWall({ src, caption })}
                  />
                </div>
              ))}
            </div>
            {gallery.length === 0 && <p className="mt-2 text-sm">No gallery photos yet. Capture images first.</p>}
          </aside>
        </section>
      </div>
    </Y2KWindow>
  );
}

