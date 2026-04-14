"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { type CameraModel, useCameraStore } from "@/store/useCameraStore";

const cameraModels: CameraModel[] = ["Mini 8", "Now", "600", "Wide"];
const CameraModelView = dynamic(() => import("@/components/CameraModel"), { ssr: false });

const cameraSpecs: Record<CameraModel, { model: string; glb: string; lens: string; film: string; flash: string }> = {
  "Mini 8": {
    model: "Instax Mini 8",
    glb: "/3d_models/mini_instax.glb",
    lens: "60mm f/12.7",
    film: "instax mini",
    flash: "auto",
  },
  Now: {
    model: "Polaroid OneStep",
    glb: "/3d_models/polaroid_camera.glb",
    lens: "116mm f/8.8",
    film: "instax square",
    flash: "auto",
  },
  "600": {
    model: "Polaroid 600",
    glb: "/3d_models/polaroid_camera.glb",
    lens: "116mm f/8.8",
    film: "600 integral",
    flash: "auto",
  },
  Wide: {
    model: "Instax Wide",
    glb: "/3d_models/instax_wide.glb",
    lens: "95mm",
    film: "instax wide",
    flash: "auto",
  },
};

export function LandingHero() {
  const router = useRouter();
  const selectedModel = useCameraStore((state) => state.selectedModel);
  const setSelectedModel = useCameraStore((state) => state.setSelectedModel);
  const triggerShutter = useCameraStore((state) => state.triggerShutter);
  const setStage = useCameraStore((state) => state.setStage);
  const setWizardStep = useCameraStore((state) => state.setWizardStep);

  const currentIndex = cameraModels.indexOf(selectedModel);

  const move = (step: number) => {
    const nextIndex = (currentIndex + step + cameraModels.length) % cameraModels.length;
    setSelectedModel(cameraModels[nextIndex]);
  };

  return (
    <Y2KWindow
      title="POLAROID.WALL"
      className="mx-auto w-full max-w-5xl"
      rightSlot={
        <input
          readOnly
          value="Search..."
          aria-label="Search"
          className="w-32 border-2 border-[var(--y2k-border)] bg-white px-2 py-1 text-xs"
        />
      }
    >
      <div className="space-y-4">
        <div className="y2k-border bg-white px-3 py-2">
          <p className="pixel-text text-2xl">MODEL: {cameraSpecs[selectedModel].model}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedModel}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="y2k-border overflow-hidden bg-[#b4ccee]"
          >
            <CameraModelView modelPath={cameraSpecs[selectedModel].glb} />
          </motion.div>
        </AnimatePresence>

        <div className="y2k-border bg-white p-3 font-mono text-xs">
          <div className="grid gap-1 sm:grid-cols-2">
            <p>
              <span className="font-bold">MODEL:</span> {cameraSpecs[selectedModel].model}
            </p>
            <p>
              <span className="font-bold">LENS:</span> {cameraSpecs[selectedModel].lens}
            </p>
            <p>
              <span className="font-bold">FILM:</span> {cameraSpecs[selectedModel].film}
            </p>
            <p>
              <span className="font-bold">FLASH:</span> {cameraSpecs[selectedModel].flash}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pixel-text text-2xl">
          <button type="button" onClick={() => move(-1)} className="y2k-border bg-white px-3 py-1">
            {"< PREV"}
          </button>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {cameraModels.map((model) => (
              <button
                key={model}
                type="button"
                onClick={() => setSelectedModel(model)}
                className={`y2k-border px-3 py-1 ${
                  model === selectedModel ? "bg-[var(--y2k-pink)]" : "bg-white"
                }`}
              >
                {model}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => move(1)} className="y2k-border bg-white px-3 py-1">
            {"NEXT >"}
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <Y2KButton
            onClick={() => {
              triggerShutter();
              setWizardStep(1);
              setStage("shoot");
              router.push("/capture");
            }}
          >
            📷 START CAMERA
          </Y2KButton>
          <Y2KButton variant="ghost" onClick={() => router.push("/capture?mode=upload")}>
            🖼️ UPLOAD PHOTO
          </Y2KButton>
          <Y2KButton
            variant="ghost"
            onClick={() => {
              setStage("gallery");
              router.push("/gallery");
            }}
          >
            VIEW GALLERY
          </Y2KButton>
        </div>
      </div>
    </Y2KWindow>
  );
}
