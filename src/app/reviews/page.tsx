"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ReviewsManager from "@/components/reviews/ReviewsManager";

export default function ReviewsPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث باسم العميل، السيارة، أو نص التقييم..."
      primaryActionLabel="إضافة تقييم"
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <ReviewsManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
