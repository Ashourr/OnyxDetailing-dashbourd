"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import BookingsManager from "@/components/bookings/BookingsManager";

export default function BookingsPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث برقم الحجز، العميل، السيارة، الخدمة، اليوم، أو المدينة..."
      primaryActionLabel="حجز جديد"
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <BookingsManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
