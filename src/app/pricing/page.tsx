"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import PricingManager from "@/components/pricing/PricingManager";

export default function PricingPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث في الباقات أو المميزات (عربي أو إنجليزي)...",
        en: "Search packages or features...",
      }}
      primaryActionLabel={{ ar: "إضافة باقة", en: "Add Package" }}
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <PricingManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
