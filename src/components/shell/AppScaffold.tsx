"use client";

import { ReactNode } from "react";
import { DesktopFolders } from "@/components/shell/DesktopFolders";
import { Footer } from "@/components/shell/Footer";
import { MobileDrawer } from "@/components/shell/MobileDrawer";
import { Taskbar } from "@/components/shell/Taskbar";

type AppScaffoldProps = {
  children: ReactNode;
  showFolders?: boolean;
};

export function AppScaffold({ children, showFolders = false }: AppScaffoldProps) {
  return (
    <main className="min-h-screen w-full desktop-wallpaper">
      <Taskbar />
      <MobileDrawer />
      <div className="mx-auto flex max-w-6xl gap-6 px-4 pb-8 pt-32 md:px-10">
        {showFolders ? <DesktopFolders /> : null}
        <div className="flex-1 space-y-4">{children}</div>
      </div>
      <Footer />
    </main>
  );
}
