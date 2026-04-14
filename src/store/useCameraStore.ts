"use client";

import { create } from "zustand";

export type CameraModel = "Mini 8" | "Now" | "600" | "Wide";
export type WallTemplate =
  | "Scrapbook Collage"
  | "Clean Grid"
  | "Travel Memories"
  | "Birthday Wall"
  | "Aesthetic Mood Board";
export type GridSize = "2x2" | "3x3" | "4x4" | "Scatter";
export type TimerMode = 0 | 3 | 5 | 10;
export type FilterMode = "Vaporwave" | "Film" | "Cool" | "Warm" | "B&W" | "No Filter";
export type ExtendedFilterMode =
  | FilterMode
  | "Sepia"
  | "Vintage"
  | "Fade"
  | "Dramatic"
  | "Pinhole"
  | "Golden Hour";
export type AppStage =
  | "landing"
  | "wizard"
  | "shoot"
  | "develop"
  | "wall"
  | "gallery"
  | "documents"
  | "memories"
  | "templates";

export type WallPhoto = {
  id: string;
  src: string;
  caption: string;
  createdAt: string;
};

export type DocumentFile = {
  id: string;
  title: string;
  text: string;
  photoSrc?: string;
  createdAt: string;
};

export type MemoryFolder = {
  id: string;
  name: string;
  template: WallTemplate;
  notes: string[];
};

type CameraState = {
  selectedModel: CameraModel;
  setSelectedModel: (model: CameraModel) => void;
  shutterPulse: number;
  triggerShutter: () => void;
  stage: AppStage;
  setStage: (stage: AppStage) => void;
  wizardStep: 1 | 2 | 3 | 4;
  setWizardStep: (step: 1 | 2 | 3 | 4) => void;
  wallTemplate: WallTemplate;
  setWallTemplate: (value: WallTemplate) => void;
  gridSize: GridSize;
  setGridSize: (value: GridSize) => void;
  timerMode: TimerMode;
  setTimerMode: (value: TimerMode) => void;
  filterMode: ExtendedFilterMode;
  setFilterMode: (value: ExtendedFilterMode) => void;
  capturedPhoto: string | null;
  setCapturedPhoto: (value: string | null) => void;
  caption: string;
  setCaption: (value: string) => void;
  wallName: string;
  setWallName: (value: string) => void;
  wallPhotos: WallPhoto[];
  addPhotoToWall: (photo: Omit<WallPhoto, "id" | "createdAt">) => void;
  deleteWallPhoto: (id: string) => void;
  galleryPhotos: WallPhoto[];
  addPhotoToGallery: (photo: Omit<WallPhoto, "id" | "createdAt">) => void;
  deleteGalleryPhoto: (id: string) => void;
  updatePhotoCaption: (id: string, caption: string) => void;
  documentFiles: DocumentFile[];
  addDocumentFile: (file: Omit<DocumentFile, "id" | "createdAt">) => void;
  memoriesFolders: MemoryFolder[];
  createMemoryFolder: (name: string, template: WallTemplate) => void;
  activeFolderId: string | null;
  setActiveFolderId: (id: string | null) => void;
  profileName: string;
  setProfileName: (value: string) => void;
};

export const useCameraStore = create<CameraState>((set) => ({
  selectedModel: "Mini 8",
  setSelectedModel: (model) => set({ selectedModel: model }),
  shutterPulse: 0,
  triggerShutter: () => set((state) => ({ shutterPulse: state.shutterPulse + 1 })),
  stage: "landing",
  setStage: (stage) => set({ stage }),
  wizardStep: 1,
  setWizardStep: (step) => set({ wizardStep: step }),
  wallTemplate: "Scrapbook Collage",
  setWallTemplate: (value) => set({ wallTemplate: value }),
  gridSize: "3x3",
  setGridSize: (value) => set({ gridSize: value }),
  timerMode: 3,
  setTimerMode: (value) => set({ timerMode: value }),
  filterMode: "Vaporwave",
  setFilterMode: (value) => set({ filterMode: value }),
  capturedPhoto: null,
  setCapturedPhoto: (value) => set({ capturedPhoto: value }),
  caption: "",
  setCaption: (value) => set({ caption: value }),
  wallName: "Summer 2025",
  setWallName: (value) => set({ wallName: value }),
  wallPhotos: [],
  addPhotoToWall: (photo) =>
    set((state) => ({
      wallPhotos: [
        ...state.wallPhotos,
        {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...photo,
        },
      ],
    })),
  deleteWallPhoto: (id) =>
    set((state) => ({
      wallPhotos: state.wallPhotos.filter((photo) => photo.id !== id),
    })),
  galleryPhotos: [],
  addPhotoToGallery: (photo) =>
    set((state) => ({
      galleryPhotos: [
        {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...photo,
        },
        ...state.galleryPhotos,
      ],
    })),
  deleteGalleryPhoto: (id) =>
    set((state) => ({
      galleryPhotos: state.galleryPhotos.filter((photo) => photo.id !== id),
    })),
  updatePhotoCaption: (id, caption) =>
    set((state) => ({
      wallPhotos: state.wallPhotos.map((photo) => (photo.id === id ? { ...photo, caption } : photo)),
      galleryPhotos: state.galleryPhotos.map((photo) => (photo.id === id ? { ...photo, caption } : photo)),
    })),
  documentFiles: [],
  addDocumentFile: (file) =>
    set((state) => ({
      documentFiles: [
        {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...file,
        },
        ...state.documentFiles,
      ],
    })),
  memoriesFolders: [{ id: crypto.randomUUID(), name: "Summer 2025", template: "Scrapbook Collage", notes: [] }],
  createMemoryFolder: (name, template) =>
    set((state) => ({
      memoriesFolders: [...state.memoriesFolders, { id: crypto.randomUUID(), name, template, notes: [] }],
    })),
  activeFolderId: null,
  setActiveFolderId: (id) => set({ activeFolderId: id }),
  profileName: "Polaroid User",
  setProfileName: (value) => set({ profileName: value }),
}));
