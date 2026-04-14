"use client";

import { useState } from "react";
import { LandingHero } from "@/components/hero/LandingHero";
import { AppScaffold } from "@/components/shell/AppScaffold";
import { BootScreen } from "@/components/shell/BootScreen";

export function HomeClient() {
  const [booted, setBooted] = useState(false);

  return (
    <AppScaffold showFolders>
      {!booted && <BootScreen onDone={() => setBooted(true)} />}
      <div className="pixel-text hidden items-center justify-between text-3xl md:flex">
        <p>POLAROID.WALL OS v0.2</p>
        <p>
          {new Date().toDateString()} {"//"} ONLINE
        </p>
      </div>
      <LandingHero />
    </AppScaffold>
  );
}

