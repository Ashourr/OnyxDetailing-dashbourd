"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import TrustTickerManager from "@/components/trust-ticker/TrustTickerManager";

export default function TrustTickerPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث بالعنوان (عربي أو إنجليزي) أو اسم الأيقونة..."
      primaryActionLabel="إضافة عنصر"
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
