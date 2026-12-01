import React from "react";
import { DeveloperSpaceIntro } from "@/components/landing/DeveloperSpaceIntro";
import { PixelGeometricBackdrop } from "@/components/landing/PixelGeometricBackdrop";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSandbox } from "@/components/landing/HeroSandbox";
import { ToolExplorer } from "@/components/landing/ToolExplorer";
import { WorkflowSwitcher } from "@/components/landing/WorkflowSwitcher";
import { GuaranteeStrip } from "@/components/landing/GuaranteeStrip";
import { MeadowFooter } from "@/components/landing/MeadowFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#F7F7F5] text-[#141413]">
      <DeveloperSpaceIntro />
      <PixelGeometricBackdrop />

      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSandbox />
          <ToolExplorer />
          <WorkflowSwitcher />
          <GuaranteeStrip />
        </main>
        <MeadowFooter />
      </div>
    </div>
  );
}
