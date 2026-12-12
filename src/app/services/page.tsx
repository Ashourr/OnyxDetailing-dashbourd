"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ServicesManager from "@/components/services/ServicesManager";

export default function ServicesPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث باسم الخدمة، الوصف، الوقت، أو البنود المشمولة..."
      primaryActionLabel="إضافة خدمة"
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <ServicesManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
