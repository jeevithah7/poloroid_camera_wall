import { ExtendedFilterMode } from "@/store/useCameraStore";

export function getCssFilterForMode(mode: ExtendedFilterMode): string {
  switch (mode) {
    case "Vaporwave":
      return "contrast(1.05) saturate(1.3) hue-rotate(-12deg)";
    case "Film":
      return "contrast(0.95) saturate(0.85) sepia(0.24)";
    case "Cool":
      return "saturate(1.12) hue-rotate(18deg)";
    case "Warm":
      return "saturate(1.14) sepia(0.15)";
    case "B&W":
      return "grayscale(1) contrast(1.08)";
    case "Sepia":
      return "sepia(0.8) contrast(1.1)";
    case "Vintage":
      return "sepia(0.4) contrast(1.2) brightness(0.9) saturate(0.8)";
    case "Fade":
      return "brightness(1.1) contrast(0.85) saturate(0.7)";
    case "Dramatic":
      return "contrast(1.5) brightness(0.9) saturate(1.3)";
    case "Pinhole":
      return "contrast(1.4) brightness(0.8) saturate(0.5) blur(0.5px)";
    case "Golden Hour":
      return "sepia(0.3) saturate(1.4) brightness(1.1) hue-rotate(-10deg)";
    default:
      return "none";
  }
}
