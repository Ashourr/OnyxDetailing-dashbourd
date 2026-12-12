"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  X,
  Code2,
  Sparkles,
} from "lucide-react";
import {
  useDashboardContent,
  type TrustTickerInput,
} from "@/components/providers/DashboardContentProvider";
import type { ContentLocale } from "@/data/types";
import type { TrustTickerItem } from "@/data/trust-ticker";
import { TrustTickerIcon } from "./TrustTickerIcon";
import TrustTickerFormModal from "./TrustTickerFormModal";
import TrustTickerDetailModal from "./TrustTickerDetailModal";

interface TrustTickerManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

export default function TrustTickerManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: TrustTickerManagerProps) {
  const {
    trustTickerItems,
    addTrustTickerItem,
    updateTrustTickerItem,
    deleteTrustTickerItem,
  } = useDashboardContent();

  const [displayLang, setDisplayLang] = useState<ContentLocale>("ar");
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TrustTickerItem | null>(null);
  const [viewingItem, setViewingItem] = useState<TrustTickerItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<TrustTickerItem | null>(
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
    if (!q) return trustTickerItems;

    return trustTickerItems.filter(
      (item) =>
        item.icon.toLowerCase().includes(q) ||
        item.title.ar.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q),
    );
  }, [trustTickerItems, searchQuery]);

  const handleSave = (input: TrustTickerInput) => {
    if (activeEditingItem) {
      updateTrustTickerItem(activeEditingItem.id, input);
      showToast(`تم تعديل العنصر "${input.title.ar}" بنجاح.`);
    } else {
      addTrustTickerItem(input);
      showToast(`تمت إضافة العنصر "${input.title.ar}" بنجاح.`);
    }
    setEditingItem(null);
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    const title = deletingItem.title.ar;
    deleteTrustTickerItem(deletingItem.id);
    setDeletingItem(null);
    showToast(`تم حذف العنصر "${title}".`);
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
              <ShieldCheck className="w-3.5 h-3.5" />
              شريط الثقة · TrustTicker (عربي &amp; English)
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              إدارة شريط الثقة (TrustTicker)
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              تحكم في عناصر شريط الثقة المتحرك أسفل الهيرو — كل عنصر يحتوي على
              اسم الأيقونة والعنوان باللغتين العربية والإنجليزية.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex p-1 rounded-xl border border-onyx-border bg-onyx-bg">
              <button
                type="button"
                onClick={() => setDisplayLang("ar")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  displayLang === "ar"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                عرض بالعربي
              </button>
              <button
                type="button"
                onClick={() => setDisplayLang("en")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  displayLang === "en"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                English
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
              <span>إضافة عنصر جديد</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Live Ticker Preview Strip ===== */}
      {trustTickerItems.length > 0 && (
        <section className="onyx-card rounded-3xl overflow-hidden">
          <div className="px-5 py-3 border-b border-onyx-border flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-onyx-muted">
              <Sparkles className="w-3.5 h-3.5 text-onyx-icon" />
              معاينة شريط الثقة ({isEn ? "English" : "العربية"})
            </span>
            <span className="text-[11px] font-bold text-onyx-icon tabular-nums">
              {trustTickerItems.length} عناصر
            </span>
          </div>

          <div
            dir={isEn ? "ltr" : "rtl"}
            className="px-5 py-4 overflow-x-auto bg-onyx-bg/50"
          >
            <ul className="flex items-center gap-6 min-w-max">
              {trustTickerItems.map((item) => (
                <li
                  key={item.id}
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border border-onyx-border bg-onyx-surface shadow-sm"
                >
                  <span className="w-8 h-8 rounded-xl border border-onyx-border bg-onyx-bg text-onyx-icon flex items-center justify-center shrink-0">
                    <TrustTickerIcon name={item.icon} className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-onyx-text whitespace-nowrap">
                    {item.title[displayLang]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ===== Items Grid ===== */}
      {filteredItems.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center justify-center gap-4">
          <span className="w-14 h-14 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
            <ShieldCheck className="w-6 h-6" />
          </span>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-onyx-text">
              {searchQuery.trim()
                ? "لا توجد عناصر مطابقة للبحث"
                : "لا توجد عناصر في شريط الثقة حالياً"}
            </h2>
            <p className="text-sm text-onyx-muted max-w-md">
              {searchQuery.trim()
                ? "جرّب البحث باسم الأيقونة أو العنوان بالعربية أو الإنجليزية."
                : "ابدأ بإضافة أول عنصر (اسم الأيقونة + العنوان بالعربية والإنجليزية)."}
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
              <span>إضافة عنصر جديد</span>
            </button>
          )}
        </section>
      ) : (
        <section
          aria-label="عناصر شريط الثقة"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group onyx-card rounded-2xl p-5 flex flex-col gap-4 hover:border-onyx-icon/45 transition-all"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-12 h-12 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <TrustTickerIcon name={item.icon} className="w-5 h-5" />
                </span>

                <div className="min-w-0 flex-1 space-y-1">
                  <h2
                    dir={isEn ? "ltr" : "rtl"}
                    className="text-base font-extrabold text-onyx-text truncate"
                  >
                    {item.title[displayLang]}
                  </h2>
                  <p
                    dir={isEn ? "rtl" : "ltr"}
                    className="text-xs text-onyx-muted truncate"
                  >
                    {isEn ? item.title.ar : item.title.en}
                  </p>
                  <div className="pt-1">
                    <span
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border border-onyx-border bg-onyx-bg font-mono text-[11px] font-semibold text-onyx-icon"
                    >
                      <Code2 className="w-3 h-3 shrink-0" />
                      {item.icon}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-onyx-border/80 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingItem(item)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>عرض</span>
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
                  <span>تعديل</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeletingItem(item)}
                  aria-label={`حذف ${item.title.ar}`}
                  title="حذف"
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
        <TrustTickerFormModal
          key={activeEditingItem?.id ?? "new-trust-item"}
          initialItem={activeEditingItem}
          onClose={closeFormModal}
          onSave={handleSave}
        />
      )}

      {/* ===== View Modal ===== */}
      <TrustTickerDetailModal
        item={viewingItem}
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
          aria-labelledby="delete-trust-title"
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
                  id="delete-trust-title"
                  className="text-base font-bold text-onyx-text"
                >
                  تأكيد حذف العنصر
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setDeletingItem(null)}
                aria-label="إغلاق"
                className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-onyx-muted leading-relaxed">
                هل أنت متأكد من حذف{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingItem.title.ar} / {deletingItem.title.en}&quot;
                </strong>{" "}
                من شريط الثقة؟
              </p>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeletingItem(null)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>تأكيد الحذف</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
