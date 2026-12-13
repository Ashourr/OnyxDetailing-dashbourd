"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import TrustTickerManager from "@/components/trust-ticker/TrustTickerManager";

export default function TrustTickerPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث بالعنوان (عربي أو إنجليزي) أو اسم الأيقونة...",
        en: "Search by title or icon name...",
      }}
      primaryActionLabel={{ ar: "إضافة عنصر", en: "Add Item" }}
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <TrustTickerManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
