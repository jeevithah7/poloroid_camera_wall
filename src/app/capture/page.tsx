"use client";

import { AppScaffold } from "@/components/shell/AppScaffold";
import { ShootMode } from "@/components/studio/ShootMode";
import { useCameraStore } from "@/store/useCameraStore";

export default function CapturePage() {
  const selectedCamera = useCameraStore((s) => s.selectedModel);

  return (
    <AppScaffold>
      <div className="pixel-text text-2xl">Active camera: {selectedCamera}</div>
      <ShootMode />
    </AppScaffold>
  );
}
