"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Webcam from "react-webcam";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { getCssFilterForMode } from "@/lib/filters";
import { ExtendedFilterMode, TimerMode, useCameraStore } from "@/store/useCameraStore";

const filters: ExtendedFilterMode[] = [
  "Vaporwave",
  "Film",
  "Cool",
  "Warm",
  "B&W",
  "No Filter",
  "Sepia",
  "Vintage",
  "Fade",
  "Dramatic",
  "Pinhole",
  "Golden Hour",
];
const timers: TimerMode[] = [3, 5, 10, 0];

export function ShootMode() {
  const router = useRouter();
  const webcamRef = useRef<Webcam | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const triggerShutter = useCameraStore((s) => s.triggerShutter);
  const filterMode = useCameraStore((s) => s.filterMode);
  const setFilterMode = useCameraStore((s) => s.setFilterMode);
  const timerMode = useCameraStore((s) => s.timerMode);
  const setTimerMode = useCameraStore((s) => s.setTimerMode);
  const setCapturedPhoto = useCameraStore((s) => s.setCapturedPhoto);
  const setStage = useCameraStore((s) => s.setStage);
  const selectedModel = useCameraStore((s) => s.selectedModel);

  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  const cssFilter = useMemo(() => getCssFilterForMode(filterMode), [filterMode]);

  const captureNow = () => {
    const video = webcamRef.current?.video as HTMLVideoElement | undefined;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.filter = cssFilter;
    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL("image/png");
    setCapturedPhoto(dataUrl);
    triggerShutter();
    setStage("develop");
    router.push("/develop");
  };

  const startCapture = () => {
    if (isCapturing) return;

    if (timerMode === 0) {
      captureNow();
      return;
    }

    setIsCapturing(true);
    setCountdown(timerMode);
    let remaining = timerMode;
    const id = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        window.clearInterval(id);
        setCountdown(null);
        setIsCapturing(false);
        captureNow();
      } else {
        setCountdown(remaining);
      }
    }, 1000);
  };

  return (
    <Y2KWindow title={`Note // SHOOT MODE - ${selectedModel}`} className="mx-auto w-full max-w-4xl">
      <div className="space-y-4">
        <div className="relative y2k-border overflow-hidden bg-black">
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/png"
            mirrored
            className="h-[360px] w-full object-cover"
            style={{ filter: cssFilter }}
            videoConstraints={{ width: 1280, height: 720, facingMode: "user" }}
          />
          {countdown !== null && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/20">
              <span className="pixel-text text-8xl">{countdown}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilterMode(item)}
              className={`y2k-border px-3 py-1 ${filterMode === item ? "bg-[var(--y2k-pink)]" : "bg-white"}`}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {timers.map((item) => (
            <button
              key={item}
              onClick={() => setTimerMode(item)}
              className={`y2k-border px-3 py-1 ${timerMode === item ? "bg-[var(--y2k-lavender)]" : "bg-white"}`}
              type="button"
            >
              {item === 0 ? "manual" : `${item}s`}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <Y2KButton onClick={startCapture}>{isCapturing ? "READY..." : "CLICK!"}</Y2KButton>
          <Y2KButton variant="ghost" onClick={() => setStage("wizard")}>
            Back to Setup
          </Y2KButton>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </Y2KWindow>
  );
}
