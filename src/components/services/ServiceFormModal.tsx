"use client";

import {
  useState,
  useRef,
  useEffect,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  X,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  Sparkles,
  Check,
  Link2,
  Star,
} from "lucide-react";
import {
  STUDIO_IMAGE_PRESETS,
  type ContentLocale,
  type LocalizedList,
  type LocalizedText,
} from "@/data/types";
import type { ServiceItem } from "@/data/services";
import type { ServiceInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";

interface ServiceFormModalProps {
  initialService: ServiceItem | null;
  onClose: () => void;
  onSave: (input: ServiceInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function ServiceFormModal({
  initialService,
  onClose,
  onSave,
}: ServiceFormModalProps) {
  const isEdit = Boolean(initialService);
  const { locale, pick } = useLocale();
  const [activeLang, setActiveLang] = useState<ContentLocale>(locale);

  const [title, setTitle] = useState<LocalizedText>(
    initialService ? { ...initialService.title } : { ar: "", en: "" },
  );
  const [description, setDescription] = useState<LocalizedText>(
    initialService ? { ...initialService.description } : { ar: "", en: "" },
  );
  const [duration, setDuration] = useState<LocalizedText>(
    initialService ? { ...initialService.duration } : { ar: "", en: "" },
  );
  const [includes, setIncludes] = useState<LocalizedList>(
    initialService
      ? { ar: [...initialService.includes.ar], en: [...initialService.includes.en] }
      : { ar: [], en: [] },
  );
  const [newInclude, setNewInclude] = useState<LocalizedText>({
    ar: "",
    en: "",
  });

  // Shared non-localized fields
  const [image, setImage] = useState(
    initialService?.image ?? "/images/service_1.webp",
  );
  const [priceFrom, setPriceFrom] = useState(
    initialService ? String(initialService.priceFrom) : "",
  );
  const [featured, setFeatured] = useState(Boolean(initialService?.featured));
  const [imageError, setImageError] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const isEn = activeLang === "en";

  const arComplete = Boolean(
    title.ar.trim() &&
      description.ar.trim() &&
      duration.ar.trim() &&
      (includes.ar.some((s) => s.trim()) || newInclude.ar.trim()),
  );
  const enComplete = Boolean(
    title.en.trim() &&
      description.en.trim() &&
      duration.en.trim() &&
      (includes.en.some((s) => s.trim()) || newInclude.en.trim()),
  );

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
        setImageError(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddInclude = () => {
    const clean = newInclude[activeLang].trim();
    if (!clean) return;
    setIncludes((prev) => ({
      ...prev,
      [activeLang]: [...prev[activeLang], clean],
    }));
    setNewInclude((prev) => ({ ...prev, [activeLang]: "" }));
    setFormError(null);
  };

  const handleIncludeKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddInclude();
    }
  };

  const handleUpdateInclude = (index: number, value: string) => {
    setIncludes((prev) => ({
      ...prev,
      [activeLang]: prev[activeLang].map((item, idx) =>
        idx === index ? value : item,
      ),
    }));
  };

  const handleRemoveInclude = (index: number) => {
    setIncludes((prev) => ({
      ...prev,
      [activeLang]: prev[activeLang].filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const cleanTitle: LocalizedText = {
      ar: title.ar.trim(),
      en: title.en.trim(),
    };
    const cleanDesc: LocalizedText = {
      ar: description.ar.trim(),
      en: description.en.trim(),
    };
    const cleanDuration: LocalizedText = {
      ar: duration.ar.trim(),
      en: duration.en.trim(),
    };
    const cleanIncludes: LocalizedList = {
      ar: [
        ...includes.ar.map((i) => i.trim()).filter(Boolean),
        ...(newInclude.ar.trim() ? [newInclude.ar.trim()] : []),
      ],
      en: [
        ...includes.en.map((i) => i.trim()).filter(Boolean),
        ...(newInclude.en.trim() ? [newInclude.en.trim()] : []),
      ],
    };
    const parsedPrice = Number(priceFrom);

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setFormError(
        pick(
          "يرجى إدخال سعر صحيح أكبر من صفر.",
          "Please enter a valid price greater than zero.",
        ),
      );
      return;
    }

    if (
      !cleanTitle.ar ||
      !cleanDesc.ar ||
      !cleanDuration.ar ||
      cleanIncludes.ar.length === 0
    ) {
      setActiveLang("ar");
      setFormError(
        pick(
          "يرجى إكمال جميع الحقول باللغة العربية (العنوان، الوصف، الوقت، وبند واحد على الأقل).",
          "Please complete all Arabic fields (title, description, duration, and at least one included item).",
        ),
      );
      return;
    }

    if (
      !cleanTitle.en ||
      !cleanDesc.en ||
      !cleanDuration.en ||
      cleanIncludes.en.length === 0
    ) {
      setActiveLang("en");
      setFormError(
        pick(
          "يرجى إكمال جميع الحقول باللغة الإنجليزية أيضاً (Title, Description, Duration, What is included).",
          "Please complete all English fields as well (Title, Description, Duration, What is included).",
        ),
      );
      return;
    }

    onSave({
      title: cleanTitle,
      description: cleanDesc,
      image: image.trim() || "/images/service_1.webp",
      priceFrom: Math.round(parsedPrice),
      duration: cleanDuration,
      includes: cleanIncludes,
      featured,
    });
    onClose();
  };

  const currentIncludes = includes[activeLang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-form-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-3xl rounded-3xl overflow-hidden max-h-[80vh] flex flex-col"
      >
        {/* Header with AR / EN Switcher */}
        <div className="px-6 py-3.5 border-b border-onyx-border flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2
              id="service-form-modal-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل الخدمة", "Edit Service")
                : pick("إضافة خدمة جديدة", "Add New Service")}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Bilingual Tabs */}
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
            {/* Column 1: Basic Info + Image */}
            <div className="md:col-span-6 flex flex-col gap-3.5">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn ? "Service Title (English)" : "عنوان الخدمة (عربي)"}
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
                  placeholder={
                    isEn ? "e.g. Exterior Detail" : "مثال: تنظيف خارجي متكامل"
                  }
                  className={fieldClass}
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-onyx-muted">
                    {pick("السعر يبدأ من ($)", "Starting Price ($)")}
                  </span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={priceFrom}
                    onChange={(e) => {
                      setPriceFrom(e.target.value);
                      setFormError(null);
                    }}
                    placeholder={pick("مثال: 89", "e.g. 89")}
                    className={fieldClass}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-onyx-muted">
                    {isEn ? "Typical Time (EN)" : "الوقت المتوقع (عربي)"}
                  </span>
                  <input
                    type="text"
                    dir={isEn ? "ltr" : "rtl"}
                    value={duration[activeLang]}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDuration((prev) => ({ ...prev, [activeLang]: val }));
                      setFormError(null);
                    }}
                    placeholder={isEn ? "e.g. 2 to 3 hours" : "2 لـ 3 ساعات"}
                    className={fieldClass}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn ? "Description (English)" : "وصف الخدمة (عربي)"}
                </span>
                <textarea
                  rows={2}
                  dir={isEn ? "ltr" : "rtl"}
                  value={description[activeLang]}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDescription((prev) => ({ ...prev, [activeLang]: val }));
                    setFormError(null);
                  }}
                  placeholder={
                    isEn
                      ? "Write a short, clear description in English..."
                      : "اكتب وصفاً مختصراً وواضحاً للخدمة..."
                  }
                  className={`${fieldClass} resize-none leading-relaxed`}
                />
              </label>

              {/* Compact Image Picker (Shared) */}
              <div className="rounded-2xl border border-onyx-border bg-onyx-bg/50 p-3 space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="relative w-20 h-14 rounded-xl overflow-hidden border border-onyx-border bg-onyx-elevated shrink-0">
                    {!imageError && image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={image}
                        alt={
                          title[locale] ||
                          title.ar ||
                          title.en ||
                          pick("معاينة صورة الخدمة", "Service preview")
                        }
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-onyx-muted">
                        <ImageIcon className="w-5 h-5 opacity-40" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-onyx-muted">
                        {pick("صورة الخدمة", "Service Image")}
                      </span>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        <span>{pick("رفع صورة", "Upload")}</span>
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </div>

                    <div className="relative">
                      <Link2 className="w-3.5 h-3.5 text-onyx-muted pointer-events-none absolute top-1/2 -translate-y-1/2 start-2.5" />
                      <input
                        type="text"
                        dir="ltr"
                        value={image}
                        onChange={(e) => {
                          setImage(e.target.value);
                          setImageError(false);
                        }}
                        placeholder="/images/service_1.webp"
                        className="w-full rounded-lg border border-onyx-border bg-onyx-bg ps-8 pe-2.5 py-1.5 text-xs text-onyx-text text-left outline-none focus:border-onyx-icon"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-1.5">
                  {STUDIO_IMAGE_PRESETS.slice(1).map((preset) => {
                    const selected = image === preset.src;
                    return (
                      <button
                        key={preset.src}
                        type="button"
                        onClick={() => {
                          setImage(preset.src);
                          setImageError(false);
                        }}
                        title={preset.label}
                        className={`h-9 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          selected
                            ? "border-onyx-icon ring-2 ring-onyx-icon/30"
                            : "border-onyx-border opacity-75 hover:opacity-100"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={preset.src}
                          alt={preset.label}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Column 2: Included Features (Bilingual) + Featured Toggle */}
            <div className="md:col-span-6 flex flex-col gap-3.5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-onyx-muted">
                    {isEn
                      ? "What is included (English)"
                      : "اللي بتشملها الخدمة (عربي)"}
                  </span>
                  <span className="text-[11px] font-bold text-onyx-icon tabular-nums">
                    {currentIncludes.length} {isEn ? "items" : "بنود"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    dir={isEn ? "ltr" : "rtl"}
                    value={newInclude[activeLang]}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewInclude((prev) => ({ ...prev, [activeLang]: val }));
                    }}
                    onKeyDown={handleIncludeKeyDown}
                    placeholder={
                      isEn ? "Add included item..." : "أضف بند جديد..."
                    }
                    className={fieldClass}
                  />
                  <button
                    type="button"
                    onClick={handleAddInclude}
                    className="inline-flex items-center gap-1 h-[38px] px-3.5 rounded-xl text-xs font-semibold border border-onyx-icon/40 bg-onyx-icon/15 text-onyx-icon hover:bg-onyx-icon/25 transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{pick("إضافة", "Add")}</span>
                  </button>
                </div>

                <ul className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pe-1">
                  {currentIncludes.length === 0 ? (
                    <li className="rounded-xl border border-dashed border-onyx-border py-5 text-center text-xs text-onyx-muted">
                      {isEn
                        ? "Add included items in English above"
                        : "أضف البنود اللي بتشملها الخدمة من الحقل أعلاه"}
                    </li>
                  ) : (
                    currentIncludes.map((item, idx) => (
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
                          value={item}
                          onChange={(e) =>
                            handleUpdateInclude(idx, e.target.value)
                          }
                          aria-label={pick(`البند رقم ${idx + 1}`, `Item ${idx + 1}`)}
                          className="flex-1 bg-transparent text-xs sm:text-sm text-onyx-text outline-none min-w-0"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveInclude(idx)}
                          aria-label={pick("حذف البند", "Remove item")}
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-onyx-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              {/* Featured toggle */}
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
                      {pick(
                        'تمييز كـ "الأكثر طلباً"',
                        'Highlight as "Most Popular"',
                      )}
                    </p>
                    <p className="text-[11px] text-onyx-muted">
                      {pick(
                        "تظهر بشارة مميزة على بطاقة الخدمة",
                        "Shows a featured badge on the service card",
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
          </div>
        </div>

        {/* Sticky Compact Footer */}
        <div className="px-6 py-3.5 border-t border-onyx-border flex flex-wrap items-center justify-between gap-2.5 shrink-0 bg-onyx-surface">
          <p className="text-[11px] text-onyx-muted">
            {pick("تأكد من إدخال الحقول باللغتين", "Make sure both languages are filled:")}{" "}
            <span className={arComplete ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
              {pick("العربية", "Arabic")}
            </span>{" "}
            &amp;{" "}
            <span className={enComplete ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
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
                : pick("إضافة الخدمة", "Add Service")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
