"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import BlogManager from "@/components/blog/BlogManager";

export default function BlogPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث بعنوان المقال، الملخص، أو التاريخ..."
      primaryActionLabel="إضافة مقال"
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
