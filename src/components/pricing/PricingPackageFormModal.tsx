"use client";

import {
  useState,
  useEffect,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  X,
  Plus,
  Trash2,
  Check,
  BadgeDollarSign,
  Star,
  Car,
  Truck,
} from "lucide-react";
import type {
  ContentLocale,
  LocalizedList,
  LocalizedText,
} from "@/data/types";
import type { PricingPackageItem } from "@/data/pricing";
import type { PricingPackageInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";

interface PricingPackageFormModalProps {
  initialItem: PricingPackageItem | null;
  onClose: () => void;
  onSave: (input: PricingPackageInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function PricingPackageFormModal({
  initialItem,
  onClose,
  onSave,
}: PricingPackageFormModalProps) {
  const isEdit = Boolean(initialItem);
  const { locale, pick } = useLocale();
  const [activeLang, setActiveLang] = useState<ContentLocale>(locale);

  const [title, setTitle] = useState<LocalizedText>(
    initialItem ? { ...initialItem.title } : { ar: "", en: "" },
  );
  const [priceUnit, setPriceUnit] = useState<LocalizedText>(
    initialItem
      ? { ...initialItem.priceUnit }
      : { ar: "للزيارة", en: "per visit" },
  );
  const [sedanPrice, setSedanPrice] = useState(
    initialItem ? String(initialItem.prices.sedan) : "",
  );
  const [suvPrice, setSuvPrice] = useState(
    initialItem ? String(initialItem.prices.suv) : "",
  );
  const [features, setFeatures] = useState<LocalizedList>(
    initialItem
      ? {
          ar: [...initialItem.features.ar],
          en: [...initialItem.features.en],
        }
      : { ar: [], en: [] },
  );
  const [newFeature, setNewFeature] = useState<LocalizedText>({
    ar: "",
    en: "",
  });
  const [featured, setFeatured] = useState(Boolean(initialItem?.featured));
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const isEn = activeLang === "en";

  const arComplete = Boolean(
    title.ar.trim() &&
      priceUnit.ar.trim() &&
      (features.ar.some((f) => f.trim()) || newFeature.ar.trim()),
  );
  const enComplete = Boolean(
    title.en.trim() &&
      priceUnit.en.trim() &&
      (features.en.some((f) => f.trim()) || newFeature.en.trim()),
  );

  const handleAddFeature = () => {
    const clean = newFeature[activeLang].trim();
    if (!clean) return;
    setFeatures((prev) => ({
      ...prev,
      [activeLang]: [...prev[activeLang], clean],
    }));
    setNewFeature((prev) => ({ ...prev, [activeLang]: "" }));
    setFormError(null);
  };

  const handleFeatureKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddFeature();
    }
  };

  const handleUpdateFeature = (index: number, value: string) => {
    setFeatures((prev) => ({
      ...prev,
      [activeLang]: prev[activeLang].map((item, idx) =>
        idx === index ? value : item,
      ),
    }));
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures((prev) => ({
      ...prev,
      [activeLang]: prev[activeLang].filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const parsedSedan = Number(sedanPrice);
    const parsedSuv = Number(suvPrice);

    if (
      !Number.isFinite(parsedSedan) ||
      parsedSedan <= 0 ||
      !Number.isFinite(parsedSuv) ||
      parsedSuv <= 0
    ) {
      setFormError(
        pick(
          "يرجى إدخال سعر صحيح أكبر من صفر للسيدان و SUV.",
          "Please enter valid prices greater than zero for Sedan and SUV.",
        ),
      );
      return;
    }

    const cleanTitle: LocalizedText = {
      ar: title.ar.trim(),
      en: title.en.trim(),
    };
    const cleanUnit: LocalizedText = {
      ar: priceUnit.ar.trim() || "للزيارة",
      en: priceUnit.en.trim() || "per visit",
    };
    const cleanFeatures: LocalizedList = {
      ar: [
        ...features.ar.map((f) => f.trim()).filter(Boolean),
        ...(newFeature.ar.trim() ? [newFeature.ar.trim()] : []),
      ],
      en: [
        ...features.en.map((f) => f.trim()).filter(Boolean),
        ...(newFeature.en.trim() ? [newFeature.en.trim()] : []),
      ],
    };

    if (!cleanTitle.ar || cleanFeatures.ar.length === 0) {
      setActiveLang("ar");
      setFormError(
        pick(
          "يرجى إدخال اسم الباقة وميزة واحدة على الأقل بالعربية.",
          "Please enter the Arabic package name and at least one feature.",
        ),
      );
      return;
    }

    if (!cleanTitle.en || cleanFeatures.en.length === 0) {
      setActiveLang("en");
      setFormError(
        pick(
          "يرجى إدخال اسم الباقة وميزة واحدة على الأقل بالإنجليزية أيضاً.",
          "Please enter the English package name and at least one feature.",
        ),
      );
      return;
    }

    onSave({
      title: cleanTitle,
      priceUnit: cleanUnit,
      prices: {
        sedan: Math.round(parsedSedan),
        suv: Math.round(parsedSuv),
      },
      features: cleanFeatures,
      featured,
    });
    onClose();
  };

  const currentFeatures = features[activeLang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-pkg-form-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-3xl rounded-3xl overflow-hidden max-h-[80vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-3.5 border-b border-onyx-border flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <BadgeDollarSign className="w-4 h-4" />
            </span>
            <h2
              id="pricing-pkg-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل باقة السعر", "Edit Pricing Package")
                : pick("إضافة باقة سعر جديدة", "Add Pricing Package")}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {/* AR / EN Switcher */}
            <div className="inline-flex items-center gap-1 p-0.5 rounded-xl border border-onyx-border bg-onyx-bg">
              <button
                type="button"
                onClick={() => setActiveLang("ar")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeLang === "ar"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    arComplete ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                {pick("عربي", "Arabic (AR)")}
              </button>
              <button
                type="button"
                onClick={() => setActiveLang("en")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeLang === "en"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    enComplete ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                {pick("إنجليزي", "English (EN)")}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={pick("إغلاق", "Close")}
              className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable 2-Column Body */}
        <div className="p-5 sm:p-6 overflow-y-auto min-h-0 space-y-4">
          {formError && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Column 1: Title, Unit, Prices, Featured */}
            <div className="md:col-span-6 flex flex-col gap-3.5">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn ? "Package Name (English)" : "اسم الباقة (عربي)"}
                </span>
                <input
                  type="text"
                  dir={isEn ? "ltr" : "rtl"}
                  value={title[activeLang]}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTitle((prev) => ({ ...prev, [activeLang]: val }));
                    setFormError(null);
                  }}
                  placeholder={isEn ? "e.g. Full Detail" : "مثال: تنظيف شامل"}
                  className={fieldClass}
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn ? "Price Unit (English)" : "وحدة السعر (عربي)"}
                </span>
                <input
                  type="text"
                  dir={isEn ? "ltr" : "rtl"}
                  value={priceUnit[activeLang]}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPriceUnit((prev) => ({ ...prev, [activeLang]: val }));
                  }}
                  placeholder={isEn ? "per visit" : "للزيارة"}
                  className={fieldClass}
                />
              </label>

              {/* Sedan & SUV Prices */}
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-onyx-muted">
                    <Car className="w-3.5 h-3.5 text-onyx-icon" />
                    <span>{pick("سعر السيدان ($)", "Sedan Price ($)")}</span>
                  </span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={sedanPrice}
                    onChange={(e) => {
                      setSedanPrice(e.target.value);
                      setFormError(null);
                    }}
                    placeholder="189"
                    className={fieldClass}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-onyx-muted">
                    <Truck className="w-3.5 h-3.5 text-onyx-icon" />
                    <span>{pick("سعر SUV ($)", "SUV Price ($)")}</span>
                  </span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={suvPrice}
                    onChange={(e) => {
                      setSuvPrice(e.target.value);
                      setFormError(null);
                    }}
                    placeholder="229"
                    className={fieldClass}
                  />
                </label>
              </div>

              {/* Featured Toggle */}
              <label className="flex items-center justify-between gap-3 rounded-xl border border-onyx-border bg-onyx-bg/60 px-3.5 py-2.5 cursor-pointer">
                <div className="flex items-center gap-2">
                  <Star
                    className={`w-4 h-4 shrink-0 ${
                      featured
                        ? "text-amber-400 fill-amber-400"
                        : "text-onyx-muted"
                    }`}
                  />
                  <div>
                    <p className="text-xs font-bold text-onyx-text">
                      {pick('تمييز كـ "الأكثر حجزاً"', 'Highlight as "Most Booked"')}
                    </p>
                    <p className="text-[11px] text-onyx-muted">
                      {pick(
                        "تظهر الباقة بإطار مميز وبشارة الأكثر حجزاً",
                        "Highlights this tier with a featured border & badge",
                      )}
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-4 h-4 accent-cyan-400 cursor-pointer shrink-0"
                />
              </label>
            </div>

            {/* Column 2: Features List Builder */}
            <div className="md:col-span-6 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn ? "Package Features (English)" : "مميزات الباقة (عربي)"}
                </span>
                <span className="text-[11px] font-bold text-onyx-icon tabular-nums">
                  {currentFeatures.length} {isEn ? "items" : "مميزات"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  dir={isEn ? "ltr" : "rtl"}
                  value={newFeature[activeLang]}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNewFeature((prev) => ({ ...prev, [activeLang]: val }));
                  }}
                  onKeyDown={handleFeatureKeyDown}
                  placeholder={isEn ? "Add a feature..." : "أضف ميزة جديدة..."}
                  className={fieldClass}
                />
                <button
                  type="button"
                  onClick={handleAddFeature}
                  className="inline-flex items-center gap-1 h-[38px] px-3.5 rounded-xl text-xs font-semibold border border-onyx-icon/40 bg-onyx-icon/15 text-onyx-icon hover:bg-onyx-icon/25 transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{pick("إضافة", "Add")}</span>
                </button>
              </div>

              <ul className="flex flex-col gap-1.5 max-h-52 overflow-y-auto pe-1">
                {currentFeatures.length === 0 ? (
                  <li className="rounded-xl border border-dashed border-onyx-border py-6 text-center text-xs text-onyx-muted">
                    {isEn
                      ? "Add package features in English above"
                      : "أضف مميزات الباقة من الحقل أعلاه"}
                  </li>
                ) : (
                  currentFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      dir={isEn ? "ltr" : "rtl"}
                      className="flex items-center gap-2 rounded-xl border border-onyx-border bg-onyx-bg/70 px-2.5 py-1.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-onyx-icon/15 text-onyx-icon flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <input
                        type="text"
                        value={feat}
                        onChange={(e) =>
                          handleUpdateFeature(idx, e.target.value)
                        }
                        aria-label={pick(`الميزة رقم ${idx + 1}`, `Feature ${idx + 1}`)}
                        className="flex-1 bg-transparent text-xs sm:text-sm text-onyx-text outline-none min-w-0"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(idx)}
                        aria-label={pick("حذف الميزة", "Remove feature")}
                        className="w-6 h-6 rounded-lg flex items-center justify-center text-onyx-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-6 py-3.5 border-t border-onyx-border flex flex-wrap items-center justify-between gap-2.5 shrink-0 bg-onyx-surface">
          <p className="text-[11px] text-onyx-muted">
            {pick("اكتمال اللغتين:", "Bilingual status:")}{" "}
            <span
              className={
                arComplete
                  ? "text-emerald-400 font-bold"
                  : "text-amber-400 font-bold"
              }
            >
              {pick("العربية", "Arabic")}
            </span>{" "}
            ·{" "}
            <span
              className={
                enComplete
                  ? "text-emerald-400 font-bold"
                  : "text-amber-400 font-bold"
              }
            >
              {pick("الإنجليزية", "English")}
            </span>
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
            >
              {pick("إلغاء", "Cancel")}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_6px_18px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              {isEdit
                ? pick("حفظ التعديلات", "Save Changes")
                : pick("إضافة الباقة", "Add Package")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
