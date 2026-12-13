"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ReviewsManager from "@/components/reviews/ReviewsManager";

export default function ReviewsPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث باسم العميل، السيارة، أو نص التقييم...",
        en: "Search by customer name, vehicle, or review text...",
      }}
      primaryActionLabel={{ ar: "إضافة تقييم", en: "Add Review" }}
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
