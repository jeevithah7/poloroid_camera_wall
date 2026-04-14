"use client";

import Image from "next/image";
import { AppScaffold } from "@/components/shell/AppScaffold";
import { MemoriesWindow } from "@/components/studio/MemoriesWindow";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { useCameraStore } from "@/store/useCameraStore";

export default function WallsPage() {
  const folders = useCameraStore((s) => s.memoriesFolders);
  const gallery = useCameraStore((s) => s.galleryPhotos);
  const wallPhotos = useCameraStore((s) => s.wallPhotos);
  const setWallName = useCameraStore((s) => s.setWallName);
  const setWallTemplate = useCameraStore((s) => s.setWallTemplate);
  const activeFolderId = useCameraStore((s) => s.activeFolderId);
  const setActiveFolderId = useCameraStore((s) => s.setActiveFolderId);
  const setStage = useCameraStore((s) => s.setStage);

  const previewPhotos = gallery.length > 0 ? gallery : wallPhotos;

  return (
    <AppScaffold>
      <Y2KWindow title="My Walls" className="mx-auto w-full max-w-5xl">
        <div className="grid gap-3 md:grid-cols-2">
          {folders.map((folder) => (
            <article key={folder.id} className={`y2k-border p-3 ${activeFolderId === folder.id ? "bg-[#ffeef5]" : "bg-white"}`}>
              <p className="pixel-text text-3xl">{folder.name}</p>
              <p className="text-xs opacity-80">{folder.template}</p>
              <p className="mt-1 text-xs">Photos: {previewPhotos.length}</p>
              <div className="mt-2 flex gap-2">
                {previewPhotos.slice(0, 3).map((photo) => (
                  <Image key={photo.id} src={photo.src} alt="wall preview" width={56} height={56} unoptimized className="y2k-border h-14 w-14 object-cover" />
                ))}
              </div>
              <div className="mt-3">
                <Y2KButton
                  onClick={() => {
                    setActiveFolderId(folder.id);
                    setWallName(folder.name);
                    setWallTemplate(folder.template);
                    setStage("memories");
                  }}
                >
                  Open Whiteboard
                </Y2KButton>
              </div>
            </article>
          ))}
        </div>
      </Y2KWindow>
      {activeFolderId ? <MemoriesWindow /> : null}
    </AppScaffold>
  );
}
