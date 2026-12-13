"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ServicesManager from "@/components/services/ServicesManager";

export default function ServicesPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث باسم الخدمة، الوصف، الوقت، أو البنود المشمولة...",
        en: "Search services by name, description, duration, or items...",
      }}
      primaryActionLabel={{ ar: "إضافة خدمة", en: "Add Service" }}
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
