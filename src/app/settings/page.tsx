"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import SettingsManager from "@/components/settings/SettingsManager";

export default function SettingsPage() {
  return (
    <DashboardShell hideSearch hidePrimaryAction>
      {() => <SettingsManager />}
    </DashboardShell>
  );
}
