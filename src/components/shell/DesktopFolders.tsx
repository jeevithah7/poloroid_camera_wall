"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCameraStore } from "@/store/useCameraStore";

type FolderProps = {
  label: string;
  color: "pink" | "yellow" | "blue";
  onOpen: () => void;
};

function FolderIcon({ label, color, onOpen }: FolderProps) {
  const bg =
    color === "pink"
      ? "bg-gradient-to-br from-[#ffb6d1] to-[#ffd7e6]"
      : color === "yellow"
        ? "bg-gradient-to-br from-[#ffe58a] to-[#fff2bd]"
        : "bg-gradient-to-br from-[#b7d8ff] to-[#e7f2ff]";

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ rotate: color === "blue" ? -2 : 2, scale: 1.03 }}
      className="flex w-[92px] flex-col items-center gap-2"
    >
      <div className={`y2k-border ${bg} h-14 w-16`} />
      <span className="pixel-text text-2xl leading-none">{label}</span>
    </motion.button>
  );
}

export function DesktopFolders() {
  const router = useRouter();
  const setStage = useCameraStore((s) => s.setStage);

  return (
    <aside className="hidden md:flex md:flex-col md:gap-5 md:pt-6">
      <FolderIcon label="Documents" color="pink" onOpen={() => router.push("/walls")} />
      <FolderIcon
        label="Memories"
        color="yellow"
        onOpen={() => {
          setStage("memories");
          router.push("/walls");
        }}
      />
      <FolderIcon label="Templates" color="blue" onOpen={() => router.push("/walls")} />
    </aside>
  );
}

