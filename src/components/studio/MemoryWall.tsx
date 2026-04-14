"use client";

import { QRCodeSVG } from "qrcode.react";
import { useMemo, useState } from "react";
import { PhotoCard } from "@/components/studio/PhotoCard";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { GridSize, WallTemplate, useCameraStore } from "@/store/useCameraStore";

const templates: WallTemplate[] = [
  "Scrapbook Collage",
  "Clean Grid",
  "Travel Memories",
  "Birthday Wall",
  "Aesthetic Mood Board",
];
const grids: GridSize[] = ["2x2", "3x3", "4x4", "Scatter"];

function getGridLimit(grid: GridSize) {
  if (grid === "2x2") return 4;
  if (grid === "3x3") return 9;
  if (grid === "4x4") return 16;
  return 999;
}

export function MemoryWall() {
  const wallName = useCameraStore((s) => s.wallName);
  const setWallName = useCameraStore((s) => s.setWallName);
  const wallPhotos = useCameraStore((s) => s.wallPhotos);
  const addPhotoToWall = useCameraStore((s) => s.addPhotoToWall);
  const deleteWallPhoto = useCameraStore((s) => s.deleteWallPhoto);
  const updatePhotoCaption = useCameraStore((s) => s.updatePhotoCaption);
  const wallTemplate = useCameraStore((s) => s.wallTemplate);
  const setWallTemplate = useCameraStore((s) => s.setWallTemplate);
  const gridSize = useCameraStore((s) => s.gridSize);
  const setGridSize = useCameraStore((s) => s.setGridSize);
  const setStage = useCameraStore((s) => s.setStage);

  const [showShare, setShowShare] = useState(false);
  const [showFullError, setShowFullError] = useState(false);
  const [copied, setCopied] = useState(false);

  const limit = getGridLimit(gridSize);
  const isFull = wallPhotos.length >= limit;
  const shareUrl = "https://polaroid-wall.demo/public/summer-2025";

  const gridClass = useMemo(() => {
    if (gridSize === "2x2") return "grid-cols-2";
    if (gridSize === "3x3") return "grid-cols-3";
    if (gridSize === "4x4") return "grid-cols-4";
    return "grid-cols-2 md:grid-cols-3";
  }, [gridSize]);

  const templateTone =
    wallTemplate === "Scrapbook Collage"
      ? "bg-[#ffeef5]"
      : wallTemplate === "Travel Memories"
        ? "bg-[#eef7ff]"
        : wallTemplate === "Birthday Wall"
          ? "bg-[#fff6df]"
          : wallTemplate === "Aesthetic Mood Board"
            ? "bg-[#f4eeff]"
            : "bg-white";

  return (
    <Y2KWindow title="Positive vibes!" className="mx-auto w-full max-w-5xl">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="pixel-text text-2xl">MY WALL:</span>
            <input
              value={wallName}
              onChange={(e) => setWallName(e.target.value)}
              className="y2k-border bg-white px-2 py-1 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <Y2KButton
              variant="ghost"
              onClick={() => {
                if (isFull) setShowFullError(true);
                else setStage("shoot");
              }}
            >
              + Add Photo
            </Y2KButton>
            <Y2KButton onClick={() => setShowShare(true)}>Share Wall</Y2KButton>
          </div>
        </div>

        <div className={`y2k-border ${templateTone} p-4`}>
          <div className={`grid ${gridClass} gap-3`}>
            {wallPhotos.map((photo, idx) => (
              <div
                key={photo.id}
                className={`y2k-border bg-white p-2 transition duration-200 hover:-translate-y-1 hover:scale-[1.02] ${
                  gridSize === "Scatter" ? (idx % 2 === 0 ? "rotate-1" : "-rotate-1") : ""
                }`}
                style={{ transformOrigin: "center" }}
              >
                <PhotoCard
                  id={photo.id}
                  src={photo.src}
                  caption={photo.caption}
                  onDelete={deleteWallPhoto}
                  onUpdateCaption={updatePhotoCaption}
                  onAddToWall={(src, caption) => addPhotoToWall({ src, caption })}
                />
              </div>
            ))}
          </div>
          {wallPhotos.length === 0 && (
            <div className="y2k-border bg-white p-5 text-center text-sm">
              No memories yet. Click <code>+ Add Photo</code> to start filling your wall.
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {templates.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setWallTemplate(item)}
              className={`y2k-border px-3 py-1 ${item === wallTemplate ? "bg-[var(--y2k-pink)]" : "bg-white"}`}
            >
              {item.replace(" Memories", "").replace(" Collage", "")}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {grids.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setGridSize(item)}
              className={`y2k-border px-3 py-1 ${item === gridSize ? "bg-[var(--y2k-lavender)]" : "bg-white"}`}
            >
              {item}
            </button>
          ))}
          <span className="y2k-border bg-white px-2 py-1 text-xs">
            {limit === 999 ? "Unlimited slots" : `${wallPhotos.length}/${limit} slots used`}
          </span>
        </div>

        {showShare && (
          <div className="y2k-border bg-white p-3">
            <p className="pixel-text text-2xl">Let&apos;s catch up offline!</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <code className="y2k-border bg-[#f6f6ff] px-2 py-1 text-xs">{shareUrl}</code>
              <Y2KButton
                onClick={() => {
                  navigator.clipboard.writeText(shareUrl);
                  setCopied(true);
                }}
              >
                Copy Link
              </Y2KButton>
              <Y2KButton variant="ghost" onClick={() => setShowShare(false)}>
                close
              </Y2KButton>
              {copied && <span className="text-xs">copied!</span>}
            </div>
            <div className="mt-3 inline-block y2k-border bg-white p-2">
              <QRCodeSVG value={shareUrl} size={110} />
            </div>
          </div>
        )}

        {showFullError && (
          <div className="y2k-border bg-white p-3">
            <p className="pixel-text text-2xl">System error :( Wall is full.</p>
            <p className="mt-1 text-sm">Switch grid size, create a new wall, or remove some photos.</p>
            <div className="mt-2">
              <Y2KButton variant="ghost" onClick={() => setShowFullError(false)}>
                ok
              </Y2KButton>
            </div>
          </div>
        )}
      </div>
    </Y2KWindow>
  );
}
