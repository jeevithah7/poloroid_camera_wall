import { PropsWithChildren, ReactNode } from "react";

type Y2KWindowProps = PropsWithChildren<{
  title: string;
  rightSlot?: ReactNode;
  className?: string;
}>;

export function Y2KWindow({ title, rightSlot, className = "", children }: Y2KWindowProps) {
  return (
    <section className={`y2k-border noise-overlay bg-white ${className}`}>
      <header className="flex items-center justify-between border-b-2 border-[var(--y2k-border)] bg-[var(--y2k-cream)] px-3 py-2">
        <div className="pixel-text text-2xl leading-none">{title}</div>
        <div className="flex items-center gap-2">
          {rightSlot}
          <div className="flex gap-1">
            <span className="h-4 w-4 border-2 border-[var(--y2k-border)] bg-white" />
            <span className="h-4 w-4 border-2 border-[var(--y2k-border)] bg-white" />
            <span className="h-4 w-4 border-2 border-[var(--y2k-border)] bg-[var(--y2k-pink)]" />
          </div>
        </div>
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}
