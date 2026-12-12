"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ProcessManager from "@/components/process/ProcessManager";

export default function ProcessPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث برقم الخطوة أو العنوان أو الوصف..."
      primaryActionLabel="إضافة خطوة"
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <ProcessManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
