"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import DashboardOverview from "@/components/overview/DashboardOverview";

export default function DashboardHomePage() {
  return (
    <DashboardShell>
      {({
        searchQuery,
        quickAddOpen,
        onCloseQuickAdd,
        onPendingCountChange,
      }) => (
        <DashboardOverview
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
          onPendingCountChange={onPendingCountChange}
        />
      )}
    </DashboardShell>
  );
}
