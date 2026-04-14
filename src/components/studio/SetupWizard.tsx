"use client";

import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { FilterMode, GridSize, TimerMode, useCameraStore, WallTemplate } from "@/store/useCameraStore";

const templates: WallTemplate[] = [
  "Scrapbook Collage",
  "Clean Grid",
  "Travel Memories",
  "Birthday Wall",
  "Aesthetic Mood Board",
];
const grids: GridSize[] = ["2x2", "3x3", "4x4", "Scatter"];
const timers: TimerMode[] = [3, 5, 10, 0];
const filters: FilterMode[] = ["Vaporwave", "Film", "Cool", "Warm", "B&W", "No Filter"];

export function SetupWizard() {
  const wizardStep = useCameraStore((s) => s.wizardStep);
  const setWizardStep = useCameraStore((s) => s.setWizardStep);
  const setStage = useCameraStore((s) => s.setStage);
  const wallTemplate = useCameraStore((s) => s.wallTemplate);
  const setWallTemplate = useCameraStore((s) => s.setWallTemplate);
  const gridSize = useCameraStore((s) => s.gridSize);
  const setGridSize = useCameraStore((s) => s.setGridSize);
  const timerMode = useCameraStore((s) => s.timerMode);
  const setTimerMode = useCameraStore((s) => s.setTimerMode);
  const filterMode = useCameraStore((s) => s.filterMode);
  const setFilterMode = useCameraStore((s) => s.setFilterMode);

  const goNext = () => {
    if (wizardStep < 4) setWizardStep((wizardStep + 1) as 1 | 2 | 3 | 4);
    else setStage("shoot");
  };
  const goBack = () => {
    if (wizardStep > 1) setWizardStep((wizardStep - 1) as 1 | 2 | 3 | 4);
    else setStage("landing");
  };

  return (
    <Y2KWindow title="System Dialog" className="mx-auto w-full max-w-3xl">
      <div className="space-y-4">
        <p className="pixel-text text-3xl">Step {wizardStep} of 4</p>

        {wizardStep === 1 && (
          <div className="space-y-2">
            <p className="font-semibold">Choose your wall style</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {templates.map((item) => (
                <button
                  key={item}
                  className={`y2k-border p-2 text-left ${wallTemplate === item ? "bg-[var(--y2k-pink)]" : "bg-white"}`}
                  onClick={() => setWallTemplate(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {wizardStep === 2 && (
          <div className="space-y-2">
            <p className="font-semibold">Grid size</p>
            <div className="flex flex-wrap gap-2">
              {grids.map((item) => (
                <button
                  key={item}
                  className={`y2k-border px-3 py-2 ${gridSize === item ? "bg-[var(--y2k-lavender)]" : "bg-white"}`}
                  onClick={() => setGridSize(item)}
                  type="button"
                >
                  {item.replace("x", "x")}
                </button>
              ))}
            </div>
            <div className="y2k-border inline-block bg-white p-3 font-mono text-xs">
              Preview: {gridSize === "Scatter" ? "[] [] [] ~ scattered" : `${gridSize} matrix`}
            </div>
          </div>
        )}

        {wizardStep === 3 && (
          <div className="space-y-2">
            <p className="font-semibold">Countdown timer</p>
            <div className="flex flex-wrap gap-2">
              {timers.map((item) => {
                const label = item === 0 ? "Manual" : `${item}s`;
                return (
                  <button
                    key={item}
                    className={`y2k-border px-3 py-2 ${timerMode === item ? "bg-[var(--y2k-pink)]" : "bg-white"}`}
                    onClick={() => setTimerMode(item)}
                    type="button"
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {wizardStep === 4 && (
          <div className="space-y-2">
            <p className="font-semibold">Default filter</p>
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  className={`y2k-border px-3 py-2 ${filterMode === item ? "bg-[var(--y2k-lavender)]" : "bg-white"}`}
                  onClick={() => setFilterMode(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <Y2KButton variant="ghost" onClick={goBack}>
            {"< back"}
          </Y2KButton>
          <Y2KButton onClick={goNext}>{wizardStep === 4 ? "Create Wall!" : "next >"}</Y2KButton>
        </div>
      </div>
    </Y2KWindow>
  );
}
