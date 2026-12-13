"use client";

import {
  useState,
  useRef,
  useEffect,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  X,
  Upload,
  Image as ImageIcon,
  Images,
  Link2,
} from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import type { GalleryInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";

interface GalleryFormModalProps {
  initialItem: GalleryItem | null;
  onClose: () => void;
  onSave: (input: GalleryInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function GalleryFormModal({
  initialItem,
  onClose,
  onSave,
}: GalleryFormModalProps) {
  const isEdit = Boolean(initialItem);
  const { pick } = useLocale();

  const [beforeImage, setBeforeImage] = useState(
    initialItem?.beforeImage ?? "/images/ba-mercedes-before.webp",
  );
  const [afterImage, setAfterImage] = useState(
    initialItem?.afterImage ?? "/images/ba-mercedes-after.webp",
  );
  const [titleAr, setTitleAr] = useState(initialItem?.title.ar ?? "");
  const [titleEn, setTitleEn] = useState(initialItem?.title.en ?? "");
  const [serviceAr, setServiceAr] = useState(initialItem?.serviceName.ar ?? "");
  const [serviceEn, setServiceEn] = useState(initialItem?.serviceName.en ?? "");

  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const beforeFileRef = useRef<HTMLInputElement>(null);
  const afterFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleUpload =
    (target: "before" | "after") => (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          if (target === "before") {
            setBeforeImage(reader.result);
            setBeforeErr(false);
          } else {
            setAfterImage(reader.result);
            setAfterErr(false);
          }
          setFormError(null);
        }
      };
      reader.readAsDataURL(file);
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const cleanBefore = beforeImage.trim();
    const cleanAfter = afterImage.trim();
    const cleanTitleAr = titleAr.trim();
    const cleanTitleEn = titleEn.trim();
    const cleanServiceAr = serviceAr.trim();
    const cleanServiceEn = serviceEn.trim();

    if (!cleanBefore || !cleanAfter) {
      setFormError(
        pick(
          "يرجى إضافة صورة (قبل) وصورة (بعد).",
          "Please provide both Before and After images.",
        ),
      );
      return;
    }

    if (!cleanTitleAr || !cleanTitleEn) {
      setFormError(
        pick(
          "يرجى إدخال العنوان باللغتين العربية والإنجليزية.",
          "Please enter the title in both Arabic and English.",
        ),
      );
      return;
    }

    if (!cleanServiceAr || !cleanServiceEn) {
      setFormError(
        pick(
          "يرجى إدخال اسم الخدمة باللغتين العربية والإنجليزية.",
          "Please enter the service name in both Arabic and English.",
        ),
      );
      return;
    }

    onSave({
      beforeImage: cleanBefore,
      afterImage: cleanAfter,
      title: { ar: cleanTitleAr, en: cleanTitleEn },
      serviceName: { ar: cleanServiceAr, en: cleanServiceEn },
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-form-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-3xl rounded-3xl overflow-hidden max-h-[80vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-3.5 border-b border-onyx-border flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <Images className="w-4 h-4" />
            </span>
            <h2
              id="gallery-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل عمل في المعرض", "Edit Gallery Item")
                : pick("إضافة عمل جديد للمعرض", "Add Gallery Item")}
            </h2>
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

        {/* Scrollable 2-Column Body */}
        <div className="p-5 sm:p-6 overflow-y-auto min-h-0 space-y-4">
          {formError && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
              {formError}
            </div>
          )}

          {/* Row 1: Before & After Image Cards Side-by-Side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Before Image */}
            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/50 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-onyx-text">
                  {pick("الصورة قبل (Before)", "Before Image")}
                </span>
                <button
                  type="button"
                  onClick={() => beforeFileRef.current?.click()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  <span>{pick("رفع صورة", "Upload")}</span>
                </button>
                <input
                  ref={beforeFileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUpload("before")}
                  className="hidden"
                />
              </div>

              <div className="relative h-28 w-full rounded-xl overflow-hidden border border-onyx-border bg-onyx-elevated">
                {!beforeErr && beforeImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={beforeImage}
                    alt={pick("معاينة الصورة قبل", "Before preview")}
                    onError={() => setBeforeErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-onyx-muted">
                    <ImageIcon className="w-5 h-5 opacity-40" />
                    <span className="text-[11px]">
                      {pick("معاينة قبل", "Before preview")}
                    </span>
                  </div>
                )}
              </div>

              <div className="relative">
                <Link2 className="w-3.5 h-3.5 text-onyx-muted pointer-events-none absolute top-1/2 -translate-y-1/2 start-2.5" />
                <input
                  type="text"
                  dir="ltr"
                  value={beforeImage}
                  onChange={(e) => {
                    setBeforeImage(e.target.value);
                    setBeforeErr(false);
                  }}
                  placeholder="/images/ba-mercedes-before.webp"
                  className="w-full rounded-lg border border-onyx-border bg-onyx-bg ps-8 pe-2.5 py-1.5 text-xs text-onyx-text text-left outline-none focus:border-onyx-icon"
                />
              </div>
            </div>

            {/* After Image */}
            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/50 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-onyx-icon">
                  {pick("الصورة بعد (After)", "After Image")}
                </span>
                <button
                  type="button"
                  onClick={() => afterFileRef.current?.click()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  <span>{pick("رفع صورة", "Upload")}</span>
                </button>
                <input
                  ref={afterFileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUpload("after")}
                  className="hidden"
                />
              </div>

              <div className="relative h-28 w-full rounded-xl overflow-hidden border border-onyx-border bg-onyx-elevated">
                {!afterErr && afterImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={afterImage}
                    alt={pick("معاينة الصورة بعد", "After preview")}
                    onError={() => setAfterErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-onyx-muted">
                    <ImageIcon className="w-5 h-5 opacity-40" />
                    <span className="text-[11px]">
                      {pick("معاينة بعد", "After preview")}
                    </span>
                  </div>
                )}
              </div>

              <div className="relative">
                <Link2 className="w-3.5 h-3.5 text-onyx-muted pointer-events-none absolute top-1/2 -translate-y-1/2 start-2.5" />
                <input
                  type="text"
                  dir="ltr"
                  value={afterImage}
                  onChange={(e) => {
                    setAfterImage(e.target.value);
                    setAfterErr(false);
                  }}
                  placeholder="/images/ba-mercedes-after.webp"
                  className="w-full rounded-lg border border-onyx-border bg-onyx-bg ps-8 pe-2.5 py-1.5 text-xs text-onyx-text text-left outline-none focus:border-onyx-icon"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Bilingual Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("العنوان (عربي)", "Title (Arabic)")}
              </span>
              <input
                type="text"
                dir="rtl"
                value={titleAr}
                onChange={(e) => {
                  setTitleAr(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: مرسيدس CLS سوداء", "e.g. مرسيدس CLS سوداء")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("العنوان (إنجليزي)", "Title (English)")}
              </span>
              <input
                type="text"
                dir="ltr"
                value={titleEn}
                onChange={(e) => {
                  setTitleEn(e.target.value);
                  setFormError(null);
                }}
                placeholder="e.g. Black Mercedes CLS"
                className={fieldClass}
              />
            </label>
          </div>

          {/* Row 3: Bilingual Service Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم الخدمة (عربي)", "Service Name (Arabic)")}
              </span>
              <input
                type="text"
                dir="rtl"
                value={serviceAr}
                onChange={(e) => {
                  setServiceAr(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: تصحيح مرحلتين وطبقة حماية", "e.g. تصحيح مرحلتين وطبقة حماية")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم الخدمة (إنجليزي)", "Service Name (English)")}
              </span>
              <input
                type="text"
                dir="ltr"
                value={serviceEn}
                onChange={(e) => {
                  setServiceEn(e.target.value);
                  setFormError(null);
                }}
                placeholder="e.g. Two-stage correction and sealant"
                className={fieldClass}
              />
            </label>
          </div>
        </div>

        {/* Sticky Compact Footer */}
        <div className="px-6 py-3.5 border-t border-onyx-border flex items-center justify-end gap-2.5 shrink-0 bg-onyx-surface">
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
              : pick("إضافة العمل", "Add Item")}
          </button>
        </div>
      </form>
    </div>
  );
}
