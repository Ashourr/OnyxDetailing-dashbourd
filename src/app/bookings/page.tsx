"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import BookingsManager from "@/components/bookings/BookingsManager";

export default function BookingsPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث برقم الحجز، العميل، السيارة، الخدمة، اليوم، أو المدينة...",
        en: "Search by booking ID, customer, vehicle, service, date, or city...",
      }}
      primaryActionLabel={{ ar: "حجز جديد", en: "New Booking" }}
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
