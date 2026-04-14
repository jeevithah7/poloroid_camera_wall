"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { useCameraStore } from "@/store/useCameraStore";

export function DocumentsWindow() {
  const files = useCameraStore((s) => s.documentFiles);
  const gallery = useCameraStore((s) => s.galleryPhotos);
  const addDocumentFile = useCameraStore((s) => s.addDocumentFile);

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [photoSrc, setPhotoSrc] = useState<string>("");

  const filteredFiles = useMemo(() => {
    const q = search.toLowerCase();
    return files.filter((f) => f.title.toLowerCase().includes(q) || f.text.toLowerCase().includes(q));
  }, [files, search]);

  return (
    <Y2KWindow
      title="Documents"
      className="mx-auto w-full max-w-5xl"
      rightSlot={
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files..."
          className="w-40 border-2 border-[var(--y2k-border)] bg-white px-2 py-1 text-xs"
        />
      }
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2 y2k-border bg-white p-3">
          <p className="pixel-text text-3xl">New file</p>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="File name"
            className="y2k-border w-full bg-white px-2 py-1 text-sm"
          />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write notes..."
            className="y2k-border h-28 w-full resize-none bg-white p-2 text-sm"
          />
          <select
            value={photoSrc}
            onChange={(e) => setPhotoSrc(e.target.value)}
            className="y2k-border w-full bg-white px-2 py-1 text-sm"
          >
            <option value="">Attach photo (optional)</option>
            {gallery.map((item) => (
              <option key={item.id} value={item.src}>
                {item.caption || item.id.slice(0, 6)}
              </option>
            ))}
          </select>
          <Y2KButton
            onClick={() => {
              if (!title.trim()) return;
              addDocumentFile({ title: title.trim(), text, photoSrc: photoSrc || undefined });
              setTitle("");
              setText("");
              setPhotoSrc("");
            }}
          >
            Save File
          </Y2KButton>
        </div>

        <div className="space-y-2">
          {filteredFiles.map((file) => (
            <article key={file.id} className="y2k-border bg-white p-3">
              <p className="pixel-text text-2xl">{file.title}</p>
              <p className="mt-1 whitespace-pre-wrap text-sm">{file.text || "No text content."}</p>
              {file.photoSrc && (
                <Image src={file.photoSrc} alt={file.title} width={260} height={180} unoptimized className="mt-2 h-auto w-full max-w-[260px] y2k-border" />
              )}
            </article>
          ))}
          {filteredFiles.length === 0 && <div className="y2k-border bg-white p-3 text-sm">No files yet. Create one on the left.</div>}
        </div>
      </div>
    </Y2KWindow>
  );
}

