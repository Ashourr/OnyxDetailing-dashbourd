"use client";

import {
  useState,
  useRef,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  Pencil,
  Save,
  X,
  Upload,
  RotateCcw,
  CheckCircle2,
  Image as ImageIcon,
  Type,
  AlignRight,
  Clock,
  Eye,
  Link2,
  Languages,
  Plus,
  Trash2,
  Check,
  ListChecks,
} from "lucide-react";
import { useDashboardContent } from "@/components/providers/DashboardContentProvider";
import {
  STUDIO_IMAGE_PRESETS,
  type ContentLocale,
  type LocalizedList,
  type LocalizedText,
} from "@/data/types";

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-4 py-2.5 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function AboutManager() {
  const { aboutContent, updateAboutContent, resetAboutContent } =
    useDashboardContent();

  const [isEditing, setIsEditing] = useState(false);
  const [activeLang, setActiveLang] = useState<ContentLocale>("ar");

  const [image, setImage] = useState(aboutContent.image);
  const [title, setTitle] = useState<LocalizedText>({ ...aboutContent.title });
  const [description, setDescription] = useState<LocalizedText>({
    ...aboutContent.description,
  });
  const [features, setFeatures] = useState<LocalizedList>({
    ar: [...aboutContent.features.ar],
    en: [...aboutContent.features.en],
  });
  const [newFeature, setNewFeature] = useState<LocalizedText>({
    ar: "",
    en: "",
  });

  const [imageError, setImageError] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const startEditing = () => {
    setImage(aboutContent.image);
    setTitle({ ...aboutContent.title });
    setDescription({ ...aboutContent.description });
    setFeatures({
      ar: [...aboutContent.features.ar],
      en: [...aboutContent.features.en],
    });
    setNewFeature({ ar: "", en: "" });
    setImageError(false);
    setFormError(null);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setImage(aboutContent.image);
    setTitle({ ...aboutContent.title });
    setDescription({ ...aboutContent.description });
    setFeatures({
      ar: [...aboutContent.features.ar],
      en: [...aboutContent.features.en],
    });
    setNewFeature({ ar: "", en: "" });
    setImageError(false);
    setFormError(null);
    setIsEditing(false);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("يرجى اختيار ملف صورة صالح.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
        setImageError(false);
      }
    };
    reader.readAsDataURL(file);
  };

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

    const cleanTitle: LocalizedText = {
      ar: title.ar.trim(),
      en: title.en.trim(),
    };
    const cleanDesc: LocalizedText = {
      ar: description.ar.trim(),
      en: description.en.trim(),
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
    const cleanImage = image.trim() || "/images/why-onyx.webp";

    if (!cleanTitle.ar || !cleanDesc.ar || cleanFeatures.ar.length === 0) {
      setActiveLang("ar");
      setFormError(
        "يرجى إكمال العنوان والوصف وميزة واحدة على الأقل باللغة العربية.",
      );
      return;
    }

    if (!cleanTitle.en || !cleanDesc.en || cleanFeatures.en.length === 0) {
      setActiveLang("en");
      setFormError(
        "يرجى إكمال العنوان والوصف وميزة واحدة على الأقل باللغة الإنجليزية أيضاً.",
      );
      return;
    }

    updateAboutContent({
      image: cleanImage,
      title: cleanTitle,
      description: cleanDesc,
      features: cleanFeatures,
    });
    setFormError(null);
    setIsEditing(false);
    showToast("تم حفظ تعديلات قسم (معلومات عنا) بنجاح.");
  };

  const handleReset = () => {
    resetAboutContent();
    setIsEditing(false);
    setFormError(null);
    showToast("تمت استعادة البيانات الافتراضية لقسم (معلومات عنا).");
  };

  const isEn = activeLang === "en";
  const activeImage = isEditing ? image : aboutContent.image;
  const activeTitle = isEditing
    ? title[activeLang]
    : aboutContent.title[activeLang];
  const activeDescription = isEditing
    ? description[activeLang]
    : aboutContent.description[activeLang];
  const activeFeatures = isEditing
    ? features[activeLang]
    : aboutContent.features[activeLang];

  const arComplete = Boolean(
    title.ar.trim() &&
      description.ar.trim() &&
      (features.ar.some((f) => f.trim()) || newFeature.ar.trim()),
  );
  const enComplete = Boolean(
    title.en.trim() &&
      description.en.trim() &&
      (features.en.some((f) => f.trim()) || newFeature.en.trim()),
  );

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
              <span className="w-2 h-2 rounded-full bg-onyx-icon animate-pulse" />
              قسم معلومات عنا · عربي &amp; English
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              إدارة معلومات عنا
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              عرض وتعديل الصورة، العنوان، الوصف، وقائمة المميزات باللغتين العربية
              والإنجليزية.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/40 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>استعادة الافتراضي</span>
                </button>
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                  <span>تعديل المحتوى</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={cancelEditing}
                className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>إلغاء التعديل</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ===== Main Grid: Display / Live Preview + Edit Form ===== */}
      <div
        className={`grid grid-cols-1 gap-6 ${
          isEditing ? "xl:grid-cols-12" : "lg:grid-cols-12"
        }`}
      >
        {/* Display / Live Preview Card */}
        <section
          className={`onyx-card rounded-3xl overflow-hidden flex flex-col ${
            isEditing ? "xl:col-span-6" : "lg:col-span-12"
          }`}
        >
          <div className="px-6 py-4 border-b border-onyx-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
                <Eye className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-base font-bold text-onyx-text">
                  {isEditing ? "معاينة مباشرة للتعديلات" : "المحتوى المعروض حالياً"}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {isEn
                    ? "عرض النسخة الإنجليزية (English)"
                    : "عرض النسخة العربية"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="inline-flex p-1 rounded-xl border border-onyx-border bg-onyx-bg">
                <button
                  type="button"
                  onClick={() => setActiveLang("ar")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeLang === "ar"
                      ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                      : "text-onyx-muted hover:text-onyx-text"
                  }`}
                >
                  العربية
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLang("en")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeLang === "en"
                      ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                      : "text-onyx-muted hover:text-onyx-text"
                  }`}
                >
                  English
                </button>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted">
                <Clock className="w-3.5 h-3.5 text-onyx-icon" />
                {aboutContent.updatedAt}
              </span>
            </div>
          </div>

          <div
            className={`p-6 grid grid-cols-1 gap-6 items-start ${
              isEditing ? "" : "lg:grid-cols-12"
            }`}
          >
            {/* Image Showcase */}
            <div className={isEditing ? "" : "lg:col-span-5"}>
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated">
                {!imageError && activeImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeImage}
                    alt={activeTitle || "صورة معلومات عنا"}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-onyx-muted p-6 text-center">
                    <ImageIcon className="w-10 h-10 opacity-40" />
                    <p className="text-xs">
                      تعذر تحميل الصورة، تأكد من الرابط أو ارفع صورة أخرى
                    </p>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-white backdrop-blur-md border border-white/15">
                  <ImageIcon className="w-3.5 h-3.5 text-cyan-300" />
                  صورة القسم
                </span>
              </div>
            </div>

            {/* Text + Features Showcase */}
            <div
              dir={isEn ? "ltr" : "rtl"}
              className={`flex flex-col gap-4 ${
                isEditing ? "" : "lg:col-span-7"
              }`}
            >
              <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-onyx-icon">
                  <Type className="w-3.5 h-3.5" />
                  <span>{isEn ? "Title" : "العنوان"}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold leading-snug text-onyx-text">
                  {activeTitle || "—"}
                </h3>
              </div>

              <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-onyx-icon">
                  <AlignRight className="w-3.5 h-3.5" />
                  <span>{isEn ? "Description" : "الوصف"}</span>
                </div>
                <p className="text-sm leading-relaxed text-onyx-muted">
                  {activeDescription || "—"}
                </p>
              </div>

              <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-onyx-icon">
                    <ListChecks className="w-3.5 h-3.5" />
                    <span>{isEn ? "Features" : "المميزات"}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-onyx-icon/15 text-onyx-icon tabular-nums">
                    {activeFeatures.length} {isEn ? "items" : "مميزات"}
                  </span>
                </div>

                {activeFeatures.length === 0 ? (
                  <p className="text-xs text-onyx-muted">—</p>
                ) : (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeFeatures.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-onyx-border/80 bg-onyx-surface px-3 py-2.5 text-xs sm:text-sm text-onyx-text/90"
                      >
                        <CheckCircle2 className="w-4 h-4 text-onyx-icon mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {!isEditing && (
                <div dir="rtl" className="pt-1">
                  <button
                    type="button"
                    onClick={startEditing}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-all cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                    <span>تعديل بيانات معلومات عنا</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Edit Form Panel */}
        {isEditing && (
          <section className="xl:col-span-6 onyx-card rounded-3xl overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-onyx-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
                  <Pencil className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-onyx-text">
                    تعديل بيانات معلومات عنا
                  </h2>
                  <p className="text-xs text-onyx-muted">
                    عدّل الصورة والنصوص والمميزات باللغتين ثم اضغط حفظ
                  </p>
                </div>
              </div>

              {/* Language Tabs */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-onyx-border bg-onyx-bg">
                <button
                  type="button"
                  onClick={() => setActiveLang("ar")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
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
                  العربية (AR)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLang("en")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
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
                  English (EN)
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
              {formError && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-500 dark:text-rose-400">
                  {formError}
                </div>
              )}

              {/* Image Upload + URL + Presets */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-onyx-muted">
                    صورة القسم (مشتركة للغتين)
                  </span>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>رفع صورة من الجهاز</span>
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
                  <Link2 className="w-4 h-4 text-onyx-muted pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5" />
                  <input
                    type="text"
                    dir="ltr"
                    value={image}
                    onChange={(e) => {
                      setImage(e.target.value);
                      setImageError(false);
                    }}
                    placeholder="/images/why-onyx.webp"
                    className={`${fieldClass} ps-10 text-left`}
                  />
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-0.5">
                  {STUDIO_IMAGE_PRESETS.map((preset) => {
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
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          selected
                            ? "border-onyx-icon ring-2 ring-onyx-icon/30 scale-[1.03]"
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

              {/* Active Language Fields Box */}
              <div className="rounded-2xl border border-onyx-border bg-onyx-bg/40 p-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-onyx-icon">
                  <Languages className="w-4 h-4" />
                  <span>
                    {isEn ? "English Content" : "المحتوى باللغة العربية"}
                  </span>
                </div>

                {/* Title */}
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-onyx-muted">
                    {isEn ? "Title (English)" : "العنوان (عربي)"}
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
                      isEn ? "Enter title in English..." : "أدخل العنوان بالعربية..."
                    }
                    className={fieldClass}
                  />
                </label>

                {/* Description */}
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-onyx-muted">
                    {isEn ? "Description (English)" : "الوصف (عربي)"}
                  </span>
                  <textarea
                    rows={3}
                    dir={isEn ? "ltr" : "rtl"}
                    value={description[activeLang]}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDescription((prev) => ({ ...prev, [activeLang]: val }));
                      setFormError(null);
                    }}
                    placeholder={
                      isEn
                        ? "Enter description in English..."
                        : "أدخل الوصف بالعربية..."
                    }
                    className={`${fieldClass} resize-y leading-relaxed`}
                  />
                </label>

                {/* Features List Editor */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-onyx-muted">
                      {isEn ? "Features (English)" : "المميزات (عربي)"}
                    </span>
                    <span className="text-[11px] font-bold text-onyx-icon tabular-nums">
                      {features[activeLang].length}{" "}
                      {isEn ? "items" : "مميزات"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      dir={isEn ? "ltr" : "rtl"}
                      value={newFeature[activeLang]}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNewFeature((prev) => ({
                          ...prev,
                          [activeLang]: val,
                        }));
                      }}
                      onKeyDown={handleFeatureKeyDown}
                      placeholder={
                        isEn ? "Add new feature..." : "أضف ميزة جديدة..."
                      }
                      className={fieldClass}
                    />
                    <button
                      type="button"
                      onClick={handleAddFeature}
                      className="inline-flex items-center gap-1 h-[42px] px-3.5 rounded-xl text-xs font-semibold border border-onyx-icon/40 bg-onyx-icon/15 text-onyx-icon hover:bg-onyx-icon/25 transition-colors cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة</span>
                    </button>
                  </div>

                  <ul className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pe-1">
                    {features[activeLang].map((feat, idx) => (
                      <li
                        key={idx}
                        dir={isEn ? "ltr" : "rtl"}
                        className="flex items-center gap-2 rounded-xl border border-onyx-border bg-onyx-bg/70 px-3 py-1.5"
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
                          aria-label={`الميزة رقم ${idx + 1}`}
                          className="flex-1 bg-transparent text-xs sm:text-sm text-onyx-text outline-none min-w-0"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveFeature(idx)}
                          aria-label="حذف الميزة"
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-onyx-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-onyx-border flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>حفظ التعديلات</span>
                </button>
              </div>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}
