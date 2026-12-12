"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import GalleryManager from "@/components/gallery/GalleryManager";

export default function GalleryPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث بالعنوان أو اسم الخدمة (عربي أو إنجليزي)..."
      primaryActionLabel="إضافة عمل"
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <GalleryManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
