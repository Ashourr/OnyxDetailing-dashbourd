"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import BlogManager from "@/components/blog/BlogManager";

export default function BlogPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث بعنوان المقال، الملخص، أو التاريخ...",
        en: "Search by article title, summary, or date...",
      }}
      primaryActionLabel={{ ar: "إضافة مقال", en: "Add Article" }}
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <BlogManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
