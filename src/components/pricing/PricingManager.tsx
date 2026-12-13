"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  BadgeDollarSign,
  CheckCircle2,
  AlertTriangle,
  X,
  Star,
  Car,
  Truck,
  Sparkles,
} from "lucide-react";
import {
  useDashboardContent,
  type PricingPackageInput,
  type PricingAddonInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ContentLocale } from "@/data/types";
import type { PricingAddonItem, PricingPackageItem } from "@/data/pricing";
import PricingPackageFormModal from "./PricingPackageFormModal";
import PricingPackageDetailModal from "./PricingPackageDetailModal";
import PricingAddonModal from "./PricingAddonModal";

interface PricingManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

type VehicleSize = "sedan" | "suv";

type DeleteTarget =
  | { type: "package"; item: PricingPackageItem }
  | { type: "addon"; item: PricingAddonItem };

export default function PricingManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: PricingManagerProps) {
  const {
    pricingPackages,
    addPricingPackage,
    updatePricingPackage,
    deletePricingPackage,
    pricingAddons,
    addPricingAddon,
    updatePricingAddon,
    deletePricingAddon,
  } = useDashboardContent();

  const { locale, isRtl, pick } = useLocale();
  const [langOverride, setLangOverride] = useState<{
    base: ContentLocale;
    lang: ContentLocale;
  } | null>(null);
  const displayLang: ContentLocale =
    langOverride && langOverride.base === locale ? langOverride.lang : locale;
  const setDisplayLang = (lang: ContentLocale) =>
    setLangOverride({ base: locale, lang });
  const [vehicle, setVehicle] = useState<VehicleSize>("sedan");

  // Package modals state
  const [pkgFormOpen, setPkgFormOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<PricingPackageItem | null>(null);
  const [viewingPkg, setViewingPkg] = useState<PricingPackageItem | null>(null);

  // Addon modals state
  const [addonFormOpen, setAddonFormOpen] = useState(false);
  const [editingAddon, setEditingAddon] = useState<PricingAddonItem | null>(
    null,
  );

  // Shared delete & toast state
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const isPkgFormOpen = pkgFormOpen || quickAddOpen;
  const activeEditingPkg = quickAddOpen ? null : editingPkg;

  const closePkgForm = () => {
    setPkgFormOpen(false);
    setEditingPkg(null);
    if (quickAddOpen) {
      onCloseQuickAdd();
    }
  };

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return pricingPackages;

    return pricingPackages.filter(
      (pkg) =>
        pkg.title.ar.toLowerCase().includes(q) ||
        pkg.title.en.toLowerCase().includes(q) ||
        pkg.features.ar.some((f) => f.toLowerCase().includes(q)) ||
        pkg.features.en.some((f) => f.toLowerCase().includes(q)),
    );
  }, [pricingPackages, searchQuery]);

  const filteredAddons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return pricingAddons;

    return pricingAddons.filter(
      (addon) =>
        addon.label.ar.toLowerCase().includes(q) ||
        addon.label.en.toLowerCase().includes(q) ||
        String(addon.price).includes(q),
    );
  }, [pricingAddons, searchQuery]);

  const handleSavePackage = (input: PricingPackageInput) => {
    if (activeEditingPkg) {
      updatePricingPackage(activeEditingPkg.id, input);
      showToast(
        pick(
          `تم تعديل باقة "${input.title.ar}" بنجاح.`,
          `Updated package "${input.title.en}" successfully.`,
        ),
      );
    } else {
      addPricingPackage(input);
      showToast(
        pick(
          `تمت إضافة باقة "${input.title.ar}" بنجاح.`,
          `Added package "${input.title.en}" successfully.`,
        ),
      );
    }
    setEditingPkg(null);
  };

  const handleSaveAddon = (input: PricingAddonInput) => {
    if (editingAddon) {
      updatePricingAddon(editingAddon.id, input);
      showToast(
        pick(
          `تم تعديل الإضافة "${input.label.ar}" بنجاح.`,
          `Updated add-on "${input.label.en}" successfully.`,
        ),
      );
    } else {
      addPricingAddon(input);
      showToast(
        pick(
          `تمت إضافة "${input.label.ar}" بنجاح.`,
          `Added "${input.label.en}" successfully.`,
        ),
      );
    }
    setEditingAddon(null);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === "package") {
      deletePricingPackage(deleteTarget.item.id);
      showToast(
        pick(
          `تم حذف باقة "${deleteTarget.item.title.ar}".`,
          `Deleted package "${deleteTarget.item.title.en}".`,
        ),
      );
    } else {
      deletePricingAddon(deleteTarget.item.id);
      showToast(
        pick(
          `تم حذف الإضافة "${deleteTarget.item.label.ar}".`,
          `Deleted add-on "${deleteTarget.item.label.en}".`,
        ),
      );
    }
    setDeleteTarget(null);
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
              <BadgeDollarSign className="w-3.5 h-3.5" />
              {pick("الباقات والإضافات", "Packages & Add-ons")}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("إدارة الأسعار والباقات", "Pricing & Packages")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "تحكم في باقات الأسعار حسب حجم السيارة (سيدان / SUV) والخدمات الإضافية (Add-ons) باللغتين العربية والإنجليزية.",
                "Manage pricing tiers by vehicle size (Sedan / SUV) and optional add-ons in Arabic & English.",
              )}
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
                {pick("عربي", "Arabic")}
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
                {pick("إنجليزي", "English")}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingPkg(null);
                setPkgFormOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة باقة جديدة", "Add New Package")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Section 1: Pricing Packages ===== */}
      <section aria-label={pick("باقات الأسعار", "Pricing packages")} className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-onyx-text">
              {pick(
                `الباقات الرئيسية (${pricingPackages.length})`,
                `Main Packages (${pricingPackages.length})`,
              )}
            </h2>
            <p className="text-xs sm:text-sm text-onyx-muted">
              {pick(
                "بدّل حجم السيارة لمعاينة الأسعار كما تظهر للعميل",
                "Toggle vehicle size to preview customer pricing",
              )}
            </p>
          </div>

          {/* Vehicle Size Toggle */}
          <div className="inline-flex p-1 rounded-2xl border border-onyx-border bg-onyx-surface shadow-sm">
            <button
              type="button"
              onClick={() => setVehicle("sedan")}
              aria-pressed={vehicle === "sedan"}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                vehicle === "sedan"
                  ? "bg-onyx-primary text-onyx-primary-text shadow-md"
                  : "text-onyx-muted hover:text-onyx-text"
              }`}
            >
              <Car className="w-4 h-4" />
              <span>{isEn ? "Sedan & Coupe" : "سيدان وكوبيه"}</span>
            </button>
            <button
              type="button"
              onClick={() => setVehicle("suv")}
              aria-pressed={vehicle === "suv"}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                vehicle === "suv"
                  ? "bg-onyx-primary text-onyx-primary-text shadow-md"
                  : "text-onyx-muted hover:text-onyx-text"
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>{isEn ? "SUV & Truck" : "SUV وشاحنة"}</span>
            </button>
          </div>
        </div>

        {filteredPackages.length === 0 ? (
          <div className="onyx-card rounded-3xl p-10 text-center text-sm text-onyx-muted">
            {pick("لا توجد باقات مطابقة للبحث الحالي.", "No packages match your search.")}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
            {filteredPackages.map((pkg) => {
              const activePrice = pkg.prices[vehicle];
              const otherLabel =
                vehicle === "sedan"
                  ? isEn
                    ? "SUV"
                    : "SUV"
                  : isEn
                    ? "Sedan"
                    : "سيدان";
              const otherPrice =
                vehicle === "sedan" ? pkg.prices.suv : pkg.prices.sedan;
              const currentFeatures = pkg.features[displayLang];

              return (
                <article
                  key={pkg.id}
                  className={`relative rounded-3xl p-6 flex flex-col gap-5 overflow-hidden transition-all ${
                    pkg.featured
                      ? "border-2 border-onyx-icon/55 bg-onyx-surface shadow-[0_18px_45px_-18px_var(--onyx-glow)]"
                      : "onyx-card hover:border-onyx-icon/45"
                  }`}
                >
                  {pkg.featured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-onyx-icon to-transparent"
                    />
                  )}

                  {/* Package Header */}
                  <div
                    dir={isEn ? "ltr" : "rtl"}
                    className="flex items-start justify-between gap-3"
                  >
                    <h3 className="text-xl font-extrabold text-onyx-text">
                      {pkg.title[displayLang]}
                    </h3>
                    {pkg.featured && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-onyx-icon/15 text-onyx-icon border border-onyx-icon/35 shrink-0">
                        <Star className="w-3 h-3 fill-current" />
                        {isEn ? "Most booked" : "الأكثر حجزاً"}
                      </span>
                    )}
                  </div>

                  {/* Price Block */}
                  <div
                    dir={isEn ? "ltr" : "rtl"}
                    className="pb-4 border-b border-onyx-border/80 flex items-end justify-between gap-2"
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold tracking-tight tabular-nums text-onyx-text">
                        ${activePrice}
                      </span>
                      <span className="text-xs sm:text-sm text-onyx-muted">
                        / {pkg.priceUnit[displayLang]}
                      </span>
                    </div>

                    <span className="px-2.5 py-1 rounded-lg border border-onyx-border bg-onyx-bg text-[11px] font-semibold text-onyx-muted tabular-nums">
                      {otherLabel}: ${otherPrice}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul
                    dir={isEn ? "ltr" : "rtl"}
                    className="flex flex-col gap-2.5 flex-1"
                  >
                    {currentFeatures.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-onyx-muted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-onyx-icon mt-0.5 shrink-0" />
                        <span className="leading-relaxed text-onyx-text/90">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Actions */}
                  <div className="pt-3 border-t border-onyx-border/80 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewingPkg(pkg)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{pick("عرض", "View")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingPkg(pkg);
                        setPkgFormOpen(true);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-all cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{pick("تعديل", "Edit")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({ type: "package", item: pkg })
                      }
                      aria-label={pick(`حذف باقة ${pkg.title.ar}`, `Delete package ${pkg.title.en}`)}
                      title={pick("حذف الباقة", "Delete package")}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ===== Section 2: Add-ons ===== */}
      <section aria-label={pick("الخدمات الإضافية", "Optional add-ons")} className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-onyx-text">
              {pick(
                `الإضافات الاختيارية (${pricingAddons.length})`,
                `Optional Add-ons (${pricingAddons.length})`,
              )}
            </h2>
            <p className="text-xs sm:text-sm text-onyx-muted">
              {pick(
                "خدمات إضافية يمكن للعميل إضافتها على أي باقة",
                "Extra services customers can bolt onto any package",
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingAddon(null);
              setAddonFormOpen(true);
            }}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-icon/40 bg-onyx-icon/15 text-onyx-icon hover:bg-onyx-icon/25 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{pick("إضافة خدمة إضافية", "Add New Add-on")}</span>
          </button>
        </div>

        {filteredAddons.length === 0 ? (
          <div className="onyx-card rounded-3xl p-8 text-center text-sm text-onyx-muted">
            {pick(
              "لا توجد خدمات إضافية مطابقة للبحث الحالي.",
              "No add-ons match your search.",
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAddons.map((addon) => (
              <article
                key={addon.id}
                className="onyx-card rounded-2xl px-5 py-4 flex items-center justify-between gap-4 hover:border-onyx-icon/45 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-onyx-icon/10 border border-onyx-icon/25 text-onyx-icon flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <h3
                      dir={isEn ? "ltr" : "rtl"}
                      className={`text-sm sm:text-base font-bold text-onyx-text leading-snug ${
                        isRtl ? "text-right" : "text-left"
                      }`}
                    >
                      {addon.label[displayLang]}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 text-sm font-extrabold tabular-nums text-onyx-icon">
                    ${addon.price}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingAddon(addon);
                      setAddonFormOpen(true);
                    }}
                    aria-label={pick(`تعديل ${addon.label.ar}`, `Edit ${addon.label.en}`)}
                    title={pick("تعديل", "Edit")}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-xl border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({ type: "addon", item: addon })
                    }
                    aria-label={pick(`حذف ${addon.label.ar}`, `Delete ${addon.label.en}`)}
                    title={pick("حذف", "Delete")}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ===== Package Add / Edit Modal ===== */}
      {isPkgFormOpen && (
        <PricingPackageFormModal
          key={activeEditingPkg?.id ?? "new-pkg"}
          initialItem={activeEditingPkg}
          onClose={closePkgForm}
          onSave={handleSavePackage}
        />
      )}

      {/* ===== Package View Modal ===== */}
      <PricingPackageDetailModal
        key={viewingPkg ? `${viewingPkg.id}-${displayLang}` : "closed"}
        item={viewingPkg}
        defaultLocale={displayLang}
        onClose={() => setViewingPkg(null)}
        onEdit={(pkg) => {
          setEditingPkg(pkg);
          setPkgFormOpen(true);
        }}
        onDelete={(pkg) => setDeleteTarget({ type: "package", item: pkg })}
      />

      {/* ===== Add-on Add / Edit Modal ===== */}
      {addonFormOpen && (
        <PricingAddonModal
          key={editingAddon?.id ?? "new-addon"}
          initialItem={editingAddon}
          onClose={() => {
            setAddonFormOpen(false);
            setEditingAddon(null);
          }}
          onSave={handleSaveAddon}
        />
      )}

      {/* ===== Delete Confirmation Modal ===== */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-pricing-title"
          onClick={() => setDeleteTarget(null)}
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
                  id="delete-pricing-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {deleteTarget.type === "package"
                    ? pick("تأكيد حذف الباقة", "Confirm Delete Package")
                    : pick("تأكيد حذف الخدمة الإضافية", "Confirm Delete Add-on")}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                aria-label={pick("إغلاق", "Close")}
                className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-onyx-muted leading-relaxed">
                {pick(
                  "هل أنت متأكد من حذف",
                  "Are you sure you want to delete",
                )}{" "}
                <strong className="text-onyx-text">
                  &quot;
                  {deleteTarget.type === "package"
                    ? `${deleteTarget.item.title.ar} / ${deleteTarget.item.title.en}`
                    : `${deleteTarget.item.label.ar} / ${deleteTarget.item.label.en}`}
                  &quot;
                </strong>
                ?
              </p>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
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
