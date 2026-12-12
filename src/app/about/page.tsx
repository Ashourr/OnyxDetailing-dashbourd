"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import AboutManager from "@/components/about/AboutManager";

export default function AboutPage() {
  return (
    <DashboardShell hideSearch hidePrimaryAction>
      {() => <AboutManager />}
    </DashboardShell>
  );
}
