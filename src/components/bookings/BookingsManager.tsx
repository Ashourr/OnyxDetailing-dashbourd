"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  CalendarCheck,
  Clock,
  MapPin,
  Car,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  X,
  Hourglass,
  Activity,
} from "lucide-react";
import {
  useDashboardContent,
  type BookingInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import {
  localizeBookingValue,
  type BookingRecord,
  type BookingStatus,
} from "@/data/dashboard";
import BookingFormModal from "./BookingFormModal";
import BookingDetailModal from "./BookingDetailModal";

interface BookingsManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

const STATUS_META: Record<
  BookingStatus,
  { ar: string; en: string; badgeClass: string; dotClass: string }
> = {
  completed: {
    ar: "مكتمل",
    en: "Completed",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dotClass: "bg-emerald-500",
  },
  in_progress: {
    ar: "قيد التنفيذ",
    en: "In Progress",
    badgeClass:
      "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    dotClass: "bg-cyan-400 animate-pulse",
  },
  confirmed: {
    ar: "مؤكد",
    en: "Confirmed",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    dotClass: "bg-sky-400",
  },
  pending: {
    ar: "معلق",
    en: "Pending",
    badgeClass:
      "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dotClass: "bg-amber-400",
  },
};

export default function BookingsManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: BookingsManagerProps) {
  const {
    bookings,
    addBooking,
    updateBooking,
    updateBookingStatus,
    deleteBooking,
  } = useDashboardContent();
  const { isEn, pick } = useLocale();

  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all",
  );
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BookingRecord | null>(null);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [deletingItem, setDeletingItem] = useState<BookingRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filterTabs: { key: "all" | BookingStatus; label: string }[] = [
    { key: "all", label: pick("الكل", "All") },
    { key: "pending", label: pick("معلق", "Pending") },
    { key: "confirmed", label: pick("مؤكد", "Confirmed") },
    { key: "in_progress", label: pick("قيد التنفيذ", "In Progress") },
    { key: "completed", label: pick("مكتمل", "Completed") },
  ];

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const isFormOpen = formOpen || quickAddOpen;
  const activeEditingItem = quickAddOpen ? null : editingItem;

  const closeFormModal = () => {
    setFormOpen(false);
    setEditingItem(null);
    if (quickAddOpen) onCloseQuickAdd();
  };

  const viewingItem = useMemo(
    () => bookings.find((b) => b.id === viewingId) ?? null,
    [bookings, viewingId],
  );

  const stats = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === "pending").length;
    const active = bookings.filter(
      (b) => b.status === "confirmed" || b.status === "in_progress",
    ).length;
    const revenue = bookings.reduce((sum, b) => sum + b.price, 0);
    return { total, pending, active, revenue };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === "all" || b.status === statusFilter;
      const matchesQuery =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.customer.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.vehicle.toLowerCase().includes(q) ||
        b.service.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.date.toLowerCase().includes(q) ||
        b.time.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, statusFilter, searchQuery]);

  const handleSave = (input: BookingInput) => {
    if (activeEditingItem) {
      updateBooking(activeEditingItem.id, input);
      showToast(
        pick(
          `تم تعديل الحجز ${activeEditingItem.id} بنجاح.`,
          `Booking ${activeEditingItem.id} updated.`,
        ),
      );
    } else {
      const randomNum = 4830 + Math.floor(Math.random() * 900);
      addBooking({ ...input, id: `ONX-${randomNum}` });
      setStatusFilter("all");
      showToast(
        pick(
          `تمت إضافة حجز العميل "${input.customer}" بنجاح.`,
          `Booking for "${input.customer}" created.`,
        ),
      );
    }
    setEditingItem(null);
  };

  const handleStatusChange = (id: string, nextStatus: BookingStatus) => {
    updateBookingStatus(id, nextStatus);
    const label = isEn ? STATUS_META[nextStatus].en : STATUS_META[nextStatus].ar;
    showToast(
      pick(
        `تم تحديث حالة الحجز ${id} إلى (${label}).`,
        `Booking ${id} status updated to (${label}).`,
      ),
    );
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    const id = deletingItem.id;
    deleteBooking(id);
    setDeletingItem(null);
    showToast(pick(`تم حذف الحجز ${id}.`, `Booking ${id} deleted.`));
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-emerald-500/35 bg-onyx-surface text-sm font-semibold text-onyx-text shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-onyx-border bg-onyx-surface p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-onyx-grid opacity-45 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 end-10 w-72 h-48 rounded-full blur-3xl opacity-20"
          style={{
            background:
              "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
          }}
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              <CalendarCheck className="w-3.5 h-3.5" />
              {pick(
                `جدول المواعيد والحجوزات (${stats.total})`,
                `Appointments & Schedule (${stats.total})`,
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("إدارة الحجوزات", "Bookings Management")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "تابع جميع حجوزات العملاء، حدّد اليوم والساعة، عدّل الحالات، أو أضف حجوزات جديدة بكل سهولة.",
                "Track customer appointments, set date & time, update statuses, or add new bookings.",
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingItem(null);
              setFormOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer shrink-0 w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>{pick("إضافة حجز جديد", "Add New Booking")}</span>
          </button>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <section
        aria-label={pick("ملخص الحجوزات", "Bookings summary")}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5"
      >
        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("إجمالي الحجوزات", "Total Bookings")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-onyx-text mt-1">
              {stats.total}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-onyx-icon/35 bg-onyx-icon/15 text-onyx-icon flex items-center justify-center shrink-0">
            <CalendarCheck className="w-5 h-5" />
          </span>
        </article>

        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("بانتظار التأكيد", "Pending Confirmation")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-amber-500 dark:text-amber-300 mt-1">
              {stats.pending}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-amber-500/35 bg-amber-500/15 text-amber-500 dark:text-amber-300 flex items-center justify-center shrink-0">
            <Hourglass className="w-5 h-5" />
          </span>
        </article>

        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("مؤكدة وقيد التنفيذ", "Confirmed & Active")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-onyx-icon mt-1">
              {stats.active}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-onyx-border bg-onyx-phone text-onyx-icon flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </span>
        </article>

        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("إجمالي القيمة", "Total Value")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-emerald-500 dark:text-emerald-400 mt-1">
              ${stats.revenue.toLocaleString("en-US")}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-500 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <DollarSign className="w-5 h-5" />
          </span>
        </article>
      </section>

      {/* Bookings Table Card */}
      <section className="onyx-card rounded-3xl overflow-hidden flex flex-col">
        <div className="p-5 sm:p-6 border-b border-onyx-border flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-onyx-text">
              {pick("قائمة الحجوزات", "Bookings List")}
            </h2>
            <p className="text-xs sm:text-sm text-onyx-muted mt-0.5">
              {pick(
                `عرض ${filteredBookings.length} من أصل ${bookings.length} حجز`,
                `Showing ${filteredBookings.length} of ${bookings.length} bookings`,
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  statusFilter === tab.key
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[920px]">
            <thead>
              <tr className="border-b border-onyx-border bg-onyx-bg/60 text-xs font-semibold text-onyx-muted">
                <th className="py-3.5 px-5 text-start">
                  {pick("رقم الحجز", "ID")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("العميل", "Customer")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("السيارة", "Vehicle")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("الخدمة", "Service")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("اليوم والساعة والموقع", "Date, Time & City")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("القيمة", "Price")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("الحالة", "Status")}
                </th>
                <th className="py-3.5 px-5 text-start">
                  {pick("إجراءات", "Actions")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-onyx-border/70 text-sm">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 px-5 text-center text-sm text-onyx-muted"
                  >
                    {pick(
                      "لا توجد حجوزات مطابقة للبحث أو الفلتر الحالي.",
                      "No bookings match your search or filter.",
                    )}
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => {
                  const meta = STATUS_META[booking.status];
                  return (
                    <tr
                      key={booking.id}
                      className="hover:bg-onyx-phone/50 transition-colors"
                    >
                      <td className="py-4 px-5 font-mono text-xs font-bold text-onyx-icon">
                        {booking.id}
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-semibold text-onyx-text">
                          {localizeBookingValue(booking.customer, isEn)}
                        </p>
                        <p
                          dir="ltr"
                          className="text-xs text-onyx-muted w-fit mt-0.5"
                        >
                          {booking.phone}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-onyx-muted shrink-0" />
                          <div>
                            <p className="font-medium text-onyx-text">
                              {localizeBookingValue(booking.vehicle, isEn)}
                            </p>
                            <p className="text-xs text-onyx-muted">
                              {localizeBookingValue(booking.size, isEn)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-medium text-onyx-text/90">
                        {localizeBookingValue(booking.service, isEn)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col gap-0.5 text-xs text-onyx-muted">
                          <span className="inline-flex items-center gap-1 text-onyx-text font-medium">
                            <Clock className="w-3.5 h-3.5 text-onyx-icon" />
                            {localizeBookingValue(booking.date, isEn)} ·{" "}
                            {localizeBookingValue(booking.time, isEn)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {localizeBookingValue(booking.city, isEn)}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-bold tabular-nums text-onyx-text">
                        ${booking.price}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${meta.badgeClass}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`}
                            />
                            {isEn ? meta.en : meta.ar}
                          </span>
                          <select
                            aria-label={pick(
                              `تغيير حالة الحجز ${booking.id}`,
                              `Update status ${booking.id}`,
                            )}
                            value={booking.status}
                            onChange={(e) =>
                              handleStatusChange(
                                booking.id,
                                e.target.value as BookingStatus,
                              )
                            }
                            className="rounded-lg border border-onyx-border bg-onyx-bg px-2 py-1 text-xs text-onyx-muted hover:border-onyx-icon/50 focus:outline-none focus:border-onyx-icon cursor-pointer"
                          >
                            <option value="pending" className="bg-onyx-surface">
                              {pick("معلق", "Pending")}
                            </option>
                            <option
                              value="confirmed"
                              className="bg-onyx-surface"
                            >
                              {pick("مؤكد", "Confirmed")}
                            </option>
                            <option
                              value="in_progress"
                              className="bg-onyx-surface"
                            >
                              {pick("قيد التنفيذ", "In Progress")}
                            </option>
                            <option
                              value="completed"
                              className="bg-onyx-surface"
                            >
                              {pick("مكتمل", "Completed")}
                            </option>
                          </select>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewingId(booking.id)}
                            title={pick("عرض التفاصيل", "View details")}
                            aria-label={pick(`عرض ${booking.id}`, `View ${booking.id}`)}
                            className="w-8 h-8 inline-flex items-center justify-center rounded-xl border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingItem(booking);
                              setFormOpen(true);
                            }}
                            title={pick("تعديل", "Edit")}
                            aria-label={pick(`تعديل ${booking.id}`, `Edit ${booking.id}`)}
                            className="w-8 h-8 inline-flex items-center justify-center rounded-xl border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeletingItem(booking)}
                            title={pick("حذف", "Delete")}
                            aria-label={pick(`حذف ${booking.id}`, `Delete ${booking.id}`)}
                            className="w-8 h-8 inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {isFormOpen && (
        <BookingFormModal
          key={activeEditingItem?.id ?? "new-booking"}
          initialItem={activeEditingItem}
          onClose={closeFormModal}
          onSave={handleSave}
        />
      )}

      <BookingDetailModal
        item={viewingItem}
        onClose={() => setViewingId(null)}
        onStatusChange={handleStatusChange}
        onEdit={(item) => {
          setEditingItem(item);
          setFormOpen(true);
        }}
        onDelete={(item) => setDeletingItem(item)}
      />

      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-booking-title"
          onClick={() => setDeletingItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="onyx-card w-full max-w-md rounded-3xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-onyx-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-500 dark:text-rose-400">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <h2
                  id="delete-booking-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {pick("تأكيد حذف الحجز", "Confirm Booking Deletion")}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setDeletingItem(null)}
                aria-label={pick("إغلاق", "Close")}
                className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-onyx-muted leading-relaxed">
                {pick("هل أنت متأكد من حذف الحجز", "Are you sure you want to delete booking")}{" "}
                <strong className="text-onyx-text font-mono">
                  {deletingItem.id}
                </strong>{" "}
                {pick("للعميل", "for")}{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingItem.customer}&quot;
                </strong>
                ?
              </p>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeletingItem(null)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
                >
                  {pick("إلغاء", "Cancel")}
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{pick("تأكيد الحذف", "Confirm Delete")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
