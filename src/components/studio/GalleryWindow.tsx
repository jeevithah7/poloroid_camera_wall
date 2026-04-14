"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { PhotoCard } from "@/components/studio/PhotoCard";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { useCameraStore } from "@/store/useCameraStore";

type Filter = "All" | "Recent" | "Trending" | "Aesthetic";

export function GalleryWindow() {
  const router = useRouter();
  const galleryPhotos = useCameraStore((s) => s.galleryPhotos);
  const wallPhotos = useCameraStore((s) => s.wallPhotos);
  const addPhotoToWall = useCameraStore((s) => s.addPhotoToWall);
  const deleteGalleryPhoto = useCameraStore((s) => s.deleteGalleryPhoto);
  const updatePhotoCaption = useCameraStore((s) => s.updatePhotoCaption);
  const [filter, setFilter] = useState<Filter>("All");
  const [trashHover, setTrashHover] = useState(false);

  const photos = galleryPhotos.length > 0 ? galleryPhotos : wallPhotos;

  const filtered = useMemo(() => {
    if (filter === "Recent") return [...photos].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (filter === "Trending") return [...photos].slice(0, 8);
    if (filter === "Aesthetic") return photos.filter((_, idx) => idx % 2 === 0);
    return photos;
  }, [filter, photos]);

  return (
    <Y2KWindow title="Public Gallery" className="mx-auto w-full max-w-5xl">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {(["All", "Recent", "Trending", "Aesthetic"] as Filter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`y2k-border px-3 py-1 ${filter === item ? "bg-[var(--y2k-pink)]" : "bg-white"}`}
            >
              {item}
            </button>
          ))}
          <Y2KButton variant="ghost" onClick={() => router.push("/capture")}>
            + Capture New
          </Y2KButton>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_170px]">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {filtered.map((photo) => (
              <div
                key={photo.id}
                draggable
                onDragStart={(e) => e.dataTransfer.setData("text/gallery-photo-id", photo.id)}
              >
                <PhotoCard
                  id={photo.id}
                  src={photo.src}
                  caption={photo.caption}
                  className="transition hover:-translate-y-1 hover:shadow-lg"
                  onDelete={deleteGalleryPhoto}
                  onUpdateCaption={updatePhotoCaption}
                  onAddToWall={(src, caption) => addPhotoToWall({ src, caption })}
                />
              </div>
            ))}
          </div>

          <aside className="space-y-2">
            <p className="pixel-text text-2xl">File Bin</p>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setTrashHover(true);
              }}
              onDragLeave={() => setTrashHover(false)}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/gallery-photo-id");
                if (id) deleteGalleryPhoto(id);
                setTrashHover(false);
              }}
              className={`y2k-border flex h-44 flex-col items-center justify-center gap-2 px-2 text-center transition ${
                trashHover ? "bg-[#ffdbe5]" : "bg-white"
              }`}
            >
              <div className="y2k-border h-16 w-16 bg-[#ffe58a]" />
              <p className="text-xs">🗑 Trash Folder</p>
              <p className="text-[10px] opacity-70">Drag photos here to delete</p>
            </div>
          </aside>
        </div>

        {filtered.length === 0 && (
          <div className="y2k-border bg-white p-4 text-sm">
            Gallery is empty. Capture a photo and use <code>Add to Wall</code> to auto-publish it here.
          </div>
        )}
      </div>
    </Y2KWindow>
  );
}

