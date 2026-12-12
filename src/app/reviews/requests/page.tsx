"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ReviewsRequestsManager from "@/components/reviews/ReviewsRequestsManager";

export default function ReviewsRequestsPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث باسم العميل، السيارة، أو نص التقييم..."
      hidePrimaryAction
    >
      {({ searchQuery }) => (
        <ReviewsRequestsManager searchQuery={searchQuery} />
      )}
    </DashboardShell>
  );
}
