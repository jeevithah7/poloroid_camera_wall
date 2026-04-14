"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DevelopPanel } from "@/components/studio/DevelopPanel";
import { DocumentsWindow } from "@/components/studio/DocumentsWindow";
import { GalleryWindow } from "@/components/studio/GalleryWindow";
import { MemoryWall } from "@/components/studio/MemoryWall";
import { MemoriesWindow } from "@/components/studio/MemoriesWindow";
import { SetupWizard } from "@/components/studio/SetupWizard";
import { ShootMode } from "@/components/studio/ShootMode";
import { TemplatesWindow } from "@/components/studio/TemplatesWindow";
import { useCameraStore } from "@/store/useCameraStore";

export function StudioFlow() {
  const stage = useCameraStore((s) => s.stage);

  if (stage === "landing") return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stage}
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 150, damping: 16 }}
      >
        {stage === "wizard" && <SetupWizard />}
        {stage === "shoot" && <ShootMode />}
        {stage === "develop" && <DevelopPanel />}
        {stage === "wall" && <MemoryWall />}
        {stage === "gallery" && <GalleryWindow />}
        {stage === "documents" && <DocumentsWindow />}
        {stage === "memories" && <MemoriesWindow />}
        {stage === "templates" && <TemplatesWindow />}
      </motion.div>
    </AnimatePresence>
  );
}
