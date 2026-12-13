"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import GalleryManager from "@/components/gallery/GalleryManager";

export default function GalleryPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث بالعنوان أو اسم الخدمة (عربي أو إنجليزي)...",
        en: "Search gallery by title or service name...",
      }}
      primaryActionLabel={{ ar: "إضافة عمل", en: "Add Item" }}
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
