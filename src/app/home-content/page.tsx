"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import HomeContentManager from "@/components/home-content/HomeContentManager";

export default function HomeContentPage() {
  return (
    <DashboardShell hideSearch hidePrimaryAction>
      {() => <HomeContentManager />}
    </DashboardShell>
  );
}
