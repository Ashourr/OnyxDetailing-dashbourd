"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  Images,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  useDashboardContent,
  type GalleryInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ContentLocale } from "@/data/types";
import type { GalleryItem } from "@/data/gallery";
import BeforeAfterPreview from "./BeforeAfterPreview";
import GalleryFormModal from "./GalleryFormModal";
import GalleryDetailModal from "./GalleryDetailModal";

interface GalleryManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

export default function GalleryManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: GalleryManagerProps) {
  const { galleryItems, addGalleryItem, updateGalleryItem, deleteGalleryItem } =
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
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [viewingItem, setViewingItem] = useState<GalleryItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<GalleryItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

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
    if (quickAddOpen) {
      onCloseQuickAdd();
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return galleryItems;

    return galleryItems.filter(
      (item) =>
        item.title.ar.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.serviceName.ar.toLowerCase().includes(q) ||
        item.serviceName.en.toLowerCase().includes(q),
    );
  }, [galleryItems, searchQuery]);

  const handleSave = (input: GalleryInput) => {
    if (activeEditingItem) {
      updateGalleryItem(activeEditingItem.id, input);
      showToast(
        pick(
          `تم تعديل "${input.title.ar}" بنجاح.`,
          `Updated "${input.title.en}" successfully.`,
        ),
      );
    } else {
      addGalleryItem(input);
      showToast(
        pick(
          `تمت إضافة "${input.title.ar}" إلى معرض الأعمال بنجاح.`,
          `Added "${input.title.en}" to gallery successfully.`,
        ),
      );
    }
    setEditingItem(null);
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    const title = deletingItem.title[locale];
    deleteGalleryItem(deletingItem.id);
    setDeletingItem(null);
    showToast(
      pick(
        `تم حذف "${title}" من معرض الأعمال.`,
        `Deleted "${title}" from gallery.`,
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
              <Images className="w-3.5 h-3.5" />
              {pick(
                `قبل وبعد · معرض الأعمال (${galleryItems.length} أعمال)`,
                `Before & After · Gallery (${galleryItems.length} items)`,
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("إدارة معرض الأعمال", "Gallery Management")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "اسحب الخط على أي بطاقة لمقارنة الصورة قبل وبعد، وأضف أو عدّل أو احذف أعمال الاستوديو باللغتين العربية والإنجليزية.",
                "Drag the slider on any card to compare Before & After photos, and manage your studio portfolio in AR & EN.",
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
              onClick={() => {
                setEditingItem(null);
                setFormOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة عمل جديد", "Add New Item")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Gallery Grid ===== */}
      {filteredItems.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center justify-center gap-4">
          <span className="w-14 h-14 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
            <Images className="w-6 h-6" />
          </span>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-onyx-text">
              {searchQuery.trim()
                ? pick("لا توجد أعمال مطابقة للبحث", "No matching gallery items")
                : pick("لا توجد أعمال في المعرض حالياً", "No gallery items yet")}
            </h2>
            <p className="text-sm text-onyx-muted max-w-md">
              {searchQuery.trim()
                ? pick(
                    "جرّب البحث بعنوان السيارة أو اسم الخدمة بالعربية أو الإنجليزية.",
                    "Try searching by vehicle title or service name in Arabic or English.",
                  )
                : pick(
                    "ابدأ بإضافة أول عمل مع صورة قبل وصورة بعد والعنوان واسم الخدمة.",
                    "Start by adding your first Before & After project with title and service name.",
                  )}
            </p>
          </div>
          {!searchQuery.trim() && (
            <button
              type="button"
              onClick={() => {
                setEditingItem(null);
                setFormOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة عمل جديد", "Add New Item")}</span>
            </button>
          )}
        </section>
      ) : (
        <section
          aria-label={pick("قائمة معرض الأعمال", "Gallery items")}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="onyx-card rounded-3xl p-3.5 sm:p-4 flex flex-col gap-4 hover:border-onyx-icon/45 transition-all"
            >
              {/* Interactive Before / After Slider */}
              <BeforeAfterPreview
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                beforeLabel={isEn ? "Before" : "قبل"}
                afterLabel={isEn ? "After" : "بعد"}
                alt={item.title[displayLang]}
              />

              {/* Title + Service Name */}
              <div
                dir={isEn ? "ltr" : "rtl"}
                className="px-1.5 space-y-1.5 flex-1"
              >
                <h2 className="text-base sm:text-lg font-extrabold text-onyx-text leading-snug">
                  {item.title[displayLang]}
                </h2>
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-onyx-icon">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.serviceName[displayLang]}</span>
                </p>
              </div>

              {/* Actions: View, Edit, Delete */}
              <div className="pt-3 border-t border-onyx-border/80 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingItem(item)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{pick("عرض", "View")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(item);
                    setFormOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-all cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{pick("تعديل", "Edit")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeletingItem(item)}
                  aria-label={pick(`حذف ${item.title.ar}`, `Delete ${item.title.en}`)}
                  title={pick("حذف", "Delete")}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* ===== Add / Edit Modal ===== */}
      {isFormOpen && (
        <GalleryFormModal
          key={activeEditingItem?.id ?? "new-gallery-item"}
          initialItem={activeEditingItem}
          onClose={closeFormModal}
          onSave={handleSave}
        />
      )}

      {/* ===== View Detail Modal ===== */}
      <GalleryDetailModal
        key={viewingItem ? `${viewingItem.id}-${displayLang}` : "closed"}
        item={viewingItem}
        defaultLocale={displayLang}
        onClose={() => setViewingItem(null)}
        onEdit={(item) => {
          setEditingItem(item);
          setFormOpen(true);
        }}
        onDelete={(item) => setDeletingItem(item)}
      />

      {/* ===== Delete Confirmation Modal ===== */}
      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-gallery-title"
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
                  id="delete-gallery-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {pick("تأكيد حذف العمل", "Confirm Delete Item")}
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
                {pick("هل أنت متأكد من حذف", "Are you sure you want to delete")}{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingItem.title.ar} / {deletingItem.title.en}&quot;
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
