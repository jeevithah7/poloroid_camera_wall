import { PropsWithChildren } from "react";

type Y2KButtonProps = PropsWithChildren<{
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
}>;

export function Y2KButton({
  children,
  onClick,
  variant = "primary",
  className = "",
}: Y2KButtonProps) {
  const palette =
    variant === "primary"
      ? "bg-[var(--y2k-pink)] hover:bg-[var(--y2k-lavender)]"
      : "bg-white/80 hover:bg-white";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`pixel-text y2k-border px-4 py-2 text-xl leading-none transition-transform hover:-translate-y-0.5 active:translate-y-0 ${palette} ${className}`}
    >
      {children}
    </button>
  );
}
