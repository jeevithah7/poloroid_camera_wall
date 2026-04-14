"use client";

import { Y2KButton } from "@/components/y2k/Y2KButton";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { WallTemplate, useCameraStore } from "@/store/useCameraStore";

const realTemplates: Array<{ name: WallTemplate; description: string }> = [
  { name: "Scrapbook Collage", description: "Layered tape style with soft shadows." },
  { name: "Clean Grid", description: "Aligned minimalist square layout." },
  { name: "Travel Memories", description: "Postcard + map themed mood." },
  { name: "Birthday Wall", description: "Confetti and celebration accents." },
  { name: "Aesthetic Mood Board", description: "Editorial moodboard spacing." },
];

export function TemplatesWindow() {
  const setWallTemplate = useCameraStore((s) => s.setWallTemplate);
  const setStage = useCameraStore((s) => s.setStage);
  const active = useCameraStore((s) => s.wallTemplate);

  return (
    <Y2KWindow title="Templates" className="mx-auto w-full max-w-5xl">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {realTemplates.map((template) => (
          <article key={template.name} className={`y2k-border p-3 ${active === template.name ? "bg-[#ffeef5]" : "bg-white"}`}>
            <p className="pixel-text text-3xl">{template.name}</p>
            <p className="mt-1 text-sm">{template.description}</p>
            <div className="mt-2 h-20 y2k-border bg-[var(--background)]" />
            <div className="mt-3 flex gap-2">
              <Y2KButton
                onClick={() => {
                  setWallTemplate(template.name);
                  setStage("wall");
                }}
              >
                Use
              </Y2KButton>
            </div>
          </article>
        ))}
      </div>
    </Y2KWindow>
  );
}

