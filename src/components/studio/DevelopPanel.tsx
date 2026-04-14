"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { downloadImage } from "@/lib/photoActions";
import { useCameraStore } from "@/store/useCameraStore";

export function DevelopPanel() {
  const router = useRouter();
  const capturedPhoto = useCameraStore((s) => s.capturedPhoto);
  const caption = useCameraStore((s) => s.caption);
  const setCaption = useCameraStore((s) => s.setCaption);
  const setStage = useCameraStore((s) => s.setStage);
  const setCapturedPhoto = useCameraStore((s) => s.setCapturedPhoto);
  const addPhotoToWall = useCameraStore((s) => s.addPhotoToWall);
  const addPhotoToGallery = useCameraStore((s) => s.addPhotoToGallery);

  const [progress, setProgress] = useState(0);
  const [showDownloadCheck, setShowDownloadCheck] = useState(false);
  const [showRetakeCheck, setShowRetakeCheck] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          window.clearInterval(id);
          return 100;
        }
        return value + 4;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [capturedPhoto]);

  const developStyle = useMemo(() => {
    const noise = 1 - progress / 100;
    const contrast = 0.8 + progress / 500;
    return {
      filter: `grayscale(${noise}) contrast(${contrast})`,
      opacity: 0.45 + progress / 220,
    };
  }, [progress]);

  const onDownload = () => {
    if (!capturedPhoto) return;
    downloadImage(capturedPhoto);
    setShowDownloadCheck(false);
  };

  if (!capturedPhoto) {
    return (
      <Y2KWindow title="Save Photo" className="mx-auto w-full max-w-3xl">
        <p>No photo captured yet. Return to Shoot Mode first.</p>
      </Y2KWindow>
    );
  }

  return (
    <Y2KWindow title="Save Photo" className="mx-auto w-full max-w-3xl">
      <div className="space-y-4">
        <div className="y2k-border bg-white p-4">
          <div className="mx-auto max-w-sm bg-white p-3 shadow-md">
            <Image
              src={capturedPhoto}
              alt="Developed photo"
              width={600}
              height={450}
              unoptimized
              style={developStyle}
              className="h-auto w-full border border-zinc-300"
            />
            <input
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="caption here..."
              className="mt-3 w-full border-b border-zinc-400 bg-transparent px-1 py-2 font-mono"
            />
          </div>
        </div>

        <div className="y2k-border bg-white p-2">
          <p className="pixel-text text-2xl">Loading... {progress}%</p>
          <div className="mt-2 h-5 w-full border-2 border-[var(--y2k-border)] bg-[#e4e4ff] p-0.5">
            <div className="h-full bg-[var(--y2k-pink)] transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Y2KButton
            onClick={() => {
              if (!capturedPhoto) return;
              addPhotoToWall({ src: capturedPhoto, caption });
              addPhotoToGallery({ src: capturedPhoto, caption });
              setCapturedPhoto(null);
              setCaption("");
              setStage("gallery");
              router.push("/gallery");
            }}
          >
            Add to Wall
          </Y2KButton>
          <Y2KButton variant="ghost" onClick={() => setShowDownloadCheck(true)}>
            Download .PNG
          </Y2KButton>
          <Y2KButton variant="ghost" onClick={() => setShowRetakeCheck(true)}>
            Retake
          </Y2KButton>
        </div>

        {showDownloadCheck && (
          <div className="y2k-border bg-white p-3">
            <p className="pixel-text text-2xl">I am not a robot.</p>
            <div className="mt-2 flex gap-2">
              <Y2KButton onClick={onDownload}>sure</Y2KButton>
              <Y2KButton variant="ghost" onClick={() => setShowDownloadCheck(false)}>
                idk
              </Y2KButton>
            </div>
          </div>
        )}

        {showRetakeCheck && (
          <div className="y2k-border bg-white p-3">
            <p className="pixel-text text-2xl">System error :( Retake photo?</p>
            <div className="mt-2 flex gap-2">
              <Y2KButton
                onClick={() => {
                  setCapturedPhoto(null);
                  setStage("shoot");
                  router.push("/capture");
                }}
              >
                oh no
              </Y2KButton>
              <Y2KButton variant="ghost" onClick={() => setShowRetakeCheck(false)}>
                ok
              </Y2KButton>
            </div>
          </div>
        )}
      </div>
    </Y2KWindow>
  );
}
