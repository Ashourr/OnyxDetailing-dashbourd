"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import ReviewsRequestsManager from "@/components/reviews/ReviewsRequestsManager";

export default function ReviewsRequestsPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث باسم العميل، السيارة، أو نص التقييم...",
        en: "Search by customer name, vehicle, or review text...",
      }}
      hidePrimaryAction
    >
      {({ searchQuery }) => (
        <ReviewsRequestsManager searchQuery={searchQuery} />
      )}
    </DashboardShell>
  );
}
