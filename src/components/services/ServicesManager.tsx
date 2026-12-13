"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  Clock,
  CheckCircle2,
  Sparkles,
  DollarSign,
  Layers,
  Star,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  useDashboardContent,
  type ServiceInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ContentLocale } from "@/data/types";
import type { ServiceItem } from "@/data/services";
import ServiceFormModal from "./ServiceFormModal";
import ServiceDetailModal from "./ServiceDetailModal";

interface ServicesManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

export default function ServicesManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: ServicesManagerProps) {
  const { services, addService, updateService, deleteService } =
    useDashboardContent();

  const { locale, pick } = useLocale();
  const [langOverride, setLangOverride] = useState<{
    base: ContentLocale;
    lang: ContentLocale;
  } | null>(null);
  const displayLang: ContentLocale =
    langOverride && langOverride.base === locale ? langOverride.lang : locale;
  const setOverrideLang = (lang: ContentLocale) =>
    setLangOverride({ base: locale, lang });
  const [formOpen, setFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(
    null,
  );
  const [viewingService, setViewingService] = useState<ServiceItem | null>(
    null,
  );
  const [deletingService, setDeletingService] = useState<ServiceItem | null>(
    null,
  );
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const isFormOpen = formOpen || quickAddOpen;
  const activeEditingService = quickAddOpen ? null : editingService;

  const closeFormModal = () => {
    setFormOpen(false);
    setEditingService(null);
    if (quickAddOpen) {
      onCloseQuickAdd();
    }
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return services;

    return services.filter(
      (srv) =>
        srv.title.ar.toLowerCase().includes(q) ||
        srv.title.en.toLowerCase().includes(q) ||
        srv.description.ar.toLowerCase().includes(q) ||
        srv.description.en.toLowerCase().includes(q) ||
        srv.duration.ar.toLowerCase().includes(q) ||
        srv.duration.en.toLowerCase().includes(q) ||
        srv.includes.ar.some((inc) => inc.toLowerCase().includes(q)) ||
        srv.includes.en.some((inc) => inc.toLowerCase().includes(q)),
    );
  }, [services, searchQuery]);

  const stats = useMemo(() => {
    if (services.length === 0) {
      return { count: 0, minPrice: 0, avgPrice: 0 };
    }
    const prices = services.map((s) => s.priceFrom);
    const minPrice = Math.min(...prices);
    const avgPrice = Math.round(
      prices.reduce((sum, p) => sum + p, 0) / prices.length,
    );
    return { count: services.length, minPrice, avgPrice };
  }, [services]);

  const openAddModal = () => {
    setEditingService(null);
    setFormOpen(true);
  };

  const openEditModal = (service: ServiceItem) => {
    setEditingService(service);
    setFormOpen(true);
  };

  const handleSaveService = (input: ServiceInput) => {
    if (activeEditingService) {
      updateService(activeEditingService.id, input);
      showToast(
        pick(
          `تم تعديل خدمة "${input.title.ar}" بنجاح.`,
          `Updated service "${input.title.en}" successfully.`,
        ),
      );
    } else {
      addService(input);
      showToast(
        pick(
          `تمت إضافة خدمة "${input.title.ar}" بنجاح.`,
          `Added service "${input.title.en}" successfully.`,
        ),
      );
    }
    setEditingService(null);
  };

  const confirmDelete = () => {
    if (!deletingService) return;
    const deletedTitle = deletingService.title[locale];
    deleteService(deletingService.id);
    setDeletingService(null);
    showToast(
      pick(
        `تم حذف خدمة "${deletedTitle}".`,
        `Deleted service "${deletedTitle}".`,
      ),
    );
  };

  const isEn = displayLang === "en";

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-emerald-500/35 bg-onyx-surface text-sm font-semibold text-onyx-text shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* ===== Header Banner ===== */}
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
              <Sparkles className="w-3.5 h-3.5" />
              {pick("إدارة الخدمات والباقات", "Services & Packages")}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("صفحة الخدمات", "Services Management")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "استعرض جميع خدمات الاستوديو باللغتين العربية والإنجليزية، أضف خدمات جديدة، عدّل الأسعار والوقت المتوقع والبنود المشمولة، أو احذف أي خدمة بكل سهولة.",
                "Browse studio services in Arabic & English, add new services, update starting prices, duration, and included features.",
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex p-1 rounded-xl border border-onyx-border bg-onyx-bg">
              <button
                type="button"
                onClick={() => setOverrideLang("ar")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  displayLang === "ar"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("عربي", "Arabic")}
              </button>
              <button
                type="button"
                onClick={() => setOverrideLang("en")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  displayLang === "en"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("إنجليزي", "English")}
              </button>
            </div>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة خدمة جديدة", "Add New Service")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Summary Stat Cards ===== */}
      <section
        aria-label={pick("ملخص الخدمات", "Services summary")}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5"
      >
        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("إجمالي الخدمات", "Total Services")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-onyx-text mt-1">
              {stats.count}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-onyx-icon/35 bg-onyx-icon/15 text-onyx-icon flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </span>
        </article>

        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("أقل سعر يبدأ من", "Lowest Starting Price")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-onyx-icon mt-1">
              ${stats.minPrice}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-onyx-border bg-onyx-phone text-onyx-icon flex items-center justify-center shrink-0">
            <DollarSign className="w-5 h-5" />
          </span>
        </article>

        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("متوسط سعر الخدمة", "Average Service Price")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-onyx-text mt-1">
              ${stats.avgPrice}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-onyx-border bg-onyx-phone text-onyx-icon flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </span>
        </article>
      </section>

      {/* ===== Services Grid ===== */}
      {filteredServices.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center justify-center gap-4">
          <span className="w-14 h-14 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
            <Sparkles className="w-6 h-6" />
          </span>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-onyx-text">
              {searchQuery.trim()
                ? pick("لا توجد خدمات مطابقة للبحث", "No matching services")
                : pick("لا توجد خدمات حالياً", "No services yet")}
            </h2>
            <p className="text-sm text-onyx-muted max-w-md">
              {searchQuery.trim()
                ? pick(
                    "جرّب البحث بكلمة أخرى بالعربية أو الإنجليزية.",
                    "Try searching with a different keyword in Arabic or English.",
                  )
                : pick(
                    "ابدأ بإضافة أول خدمة لتظهر هنا مع السعر والوقت المتوقع والتفاصيل.",
                    "Start by adding your first service with pricing, duration, and details.",
                  )}
            </p>
          </div>
          {!searchQuery.trim() && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة خدمة جديدة", "Add New Service")}</span>
            </button>
          )}
        </section>
      ) : (
        <section
          aria-label={pick("قائمة الخدمات", "Services list")}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6"
        >
          {filteredServices.map((service) => {
            const currentIncludes = service.includes[displayLang];

            return (
              <article
                key={service.id}
                className="group onyx-card rounded-3xl overflow-hidden flex flex-col hover:border-onyx-icon/45 transition-all"
              >
                {/* Service Image */}
                <div className="relative aspect-[16/10] w-full bg-onyx-elevated overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.title[displayLang]}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                  {service.featured && (
                    <span className="absolute top-3 start-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-400/95 text-slate-950 shadow-md">
                      <Star className="w-3 h-3 fill-current" />
                      {isEn ? "Most Popular" : "الأكثر طلباً"}
                    </span>
                  )}

                  {/* Price Starting From */}
                  <div className="absolute bottom-3 start-3 inline-flex items-baseline gap-1.5 px-3 py-1.5 rounded-xl bg-black/70 border border-white/15 backdrop-blur-md">
                    <span className="text-[11px] text-white/80">
                      {isEn ? "From" : "تبدأ من"}
                    </span>
                    <span className="text-base font-extrabold tabular-nums text-cyan-300">
                      ${service.priceFrom}
                    </span>
                  </div>

                  {/* Expected Duration */}
                  <div className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/70 border border-white/15 backdrop-blur-md text-[11px] font-semibold text-white">
                    <Clock className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span>{service.duration[displayLang]}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col gap-4">
                  <div
                    dir={isEn ? "ltr" : "rtl"}
                    className="space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-lg font-extrabold text-onyx-text group-hover:text-onyx-icon transition-colors">
                        {service.title[displayLang]}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-onyx-muted leading-relaxed line-clamp-2">
                      {service.description[displayLang]}
                    </p>
                  </div>

                  {/* Includes preview */}
                  <div
                    dir={isEn ? "ltr" : "rtl"}
                    className="rounded-2xl border border-onyx-border/80 bg-onyx-bg/60 p-3.5 space-y-2 flex-1"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-onyx-muted">
                      <span>
                        {isEn ? "What is included" : "اللي بتشملها الخدمة"}
                      </span>
                      <span className="text-onyx-icon tabular-nums">
                        {currentIncludes.length} {isEn ? "items" : "بنود"}
                      </span>
                    </div>

                    <ul className="space-y-1.5">
                      {currentIncludes.slice(0, 3).map((inc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-onyx-text/90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-onyx-icon mt-0.5 shrink-0" />
                          <span className="line-clamp-1">{inc}</span>
                        </li>
                      ))}
                    </ul>

                    {currentIncludes.length > 3 && (
                      <button
                        type="button"
                        onClick={() => setViewingService(service)}
                        className="text-[11px] font-semibold text-onyx-icon hover:underline pt-0.5 cursor-pointer"
                      >
                        {isEn
                          ? `+ ${currentIncludes.length - 3} more — View all`
                          : `+ ${currentIncludes.length - 3} بنود أخرى — عرض الكل`}
                      </button>
                    )}
                  </div>

                  {/* Actions Row: View, Edit, Delete */}
                  <div className="pt-3 border-t border-onyx-border/80 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewingService(service)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{pick("عرض", "View")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(service)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-all cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{pick("تعديل", "Edit")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeletingService(service)}
                      aria-label={pick(
                        `حذف خدمة ${service.title.ar}`,
                        `Delete service ${service.title.en}`,
                      )}
                      title={pick("حذف الخدمة", "Delete service")}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* ===== Add / Edit Service Modal ===== */}
      {isFormOpen && (
        <ServiceFormModal
          key={activeEditingService?.id ?? "new-service"}
          initialService={activeEditingService}
          onClose={closeFormModal}
          onSave={handleSaveService}
        />
      )}

      {/* ===== View Service Details Modal ===== */}
      <ServiceDetailModal
        key={viewingService ? `${viewingService.id}-${displayLang}` : "closed"}
        service={viewingService}
        defaultLocale={displayLang}
        onClose={() => setViewingService(null)}
        onEdit={(srv) => openEditModal(srv)}
        onDelete={(srv) => setDeletingService(srv)}
      />

      {/* ===== Delete Confirmation Modal ===== */}
      {deletingService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-service-title"
          onClick={() => setDeletingService(null)}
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
                  id="delete-service-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {pick("تأكيد حذف الخدمة", "Confirm Delete Service")}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setDeletingService(null)}
                aria-label={pick("إغلاق", "Close")}
                className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-onyx-muted leading-relaxed">
                {pick(
                  "هل أنت متأكد من حذف خدمة",
                  "Are you sure you want to delete service",
                )}{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingService.title.ar} / {deletingService.title.en}
                  &quot;
                </strong>
                ?
              </p>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeletingService(null)}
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
