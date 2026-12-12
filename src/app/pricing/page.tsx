"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import PricingManager from "@/components/pricing/PricingManager";

export default function PricingPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث في الباقات، المميزات، أو الإضافات (عربي أو إنجليزي)..."
      primaryActionLabel="إضافة باقة"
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
