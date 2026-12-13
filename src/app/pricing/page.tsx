"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import PricingManager from "@/components/pricing/PricingManager";

export default function PricingPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث في الباقات، المميزات، أو الإضافات (عربي أو إنجليزي)...",
        en: "Search packages, features, or add-ons...",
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
