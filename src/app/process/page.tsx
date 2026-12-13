"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ProcessManager from "@/components/process/ProcessManager";

export default function ProcessPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث برقم الخطوة أو العنوان أو الوصف...",
        en: "Search by step number, title, or description...",
      }}
      primaryActionLabel={{ ar: "إضافة خطوة", en: "Add Step" }}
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
