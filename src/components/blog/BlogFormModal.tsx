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
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  FileText,
  Link2,
  Heading2,
  AlignLeft,
} from "lucide-react";
import type { ContentLocale, LocalizedText } from "@/data/types";
import {
  BLOG_IMAGE_PRESETS,
  type BlogContentBlock,
  type BlogPostItem,
} from "@/data/blog";
import type { BlogPostInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";

interface BlogFormModalProps {
  initialItem: BlogPostItem | null;
  onClose: () => void;
  onSave: (input: BlogPostInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function BlogFormModal({
  initialItem,
  onClose,
  onSave,
}: BlogFormModalProps) {
  const isEdit = Boolean(initialItem);
  const { locale, pick } = useLocale();
  const [activeLang, setActiveLang] = useState<ContentLocale>(locale);

  const [image, setImage] = useState(
    initialItem?.image ?? "/images/detail-schedule.webp",
  );
  const [date, setDate] = useState(
    initialItem?.date ?? new Date().toISOString().slice(0, 10),
  );
  const [readMinutes, setReadMinutes] = useState(
    initialItem ? String(initialItem.readMinutes) : "4",
  );
  const [title, setTitle] = useState<LocalizedText>(
    initialItem ? { ...initialItem.title } : { ar: "", en: "" },
  );
  const [description, setDescription] = useState<LocalizedText>(
    initialItem ? { ...initialItem.description } : { ar: "", en: "" },
  );
  const [content, setContent] = useState<{
    ar: BlogContentBlock[];
    en: BlogContentBlock[];
  }>(
    initialItem
      ? {
          ar: initialItem.content.ar.map((b) => ({ ...b })),
          en: initialItem.content.en.map((b) => ({ ...b })),
        }
      : {
          ar: [{ type: "p", text: "" }],
          en: [{ type: "p", text: "" }],
        },
  );

  const [imageError, setImageError] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const isEn = activeLang === "en";

  const arComplete = Boolean(
    title.ar.trim() &&
      description.ar.trim() &&
      content.ar.some((b) => b.text.trim()),
  );
  const enComplete = Boolean(
    title.en.trim() &&
      description.en.trim() &&
      content.en.some((b) => b.text.trim()),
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

  const handleAddBlock = (type: "h2" | "p") => {
    setContent((prev) => ({
      ...prev,
      [activeLang]: [...prev[activeLang], { type, text: "" }],
    }));
  };

  const handleUpdateBlock = (index: number, text: string) => {
    setContent((prev) => ({
      ...prev,
      [activeLang]: prev[activeLang].map((b, idx) =>
        idx === index ? { ...b, text } : b,
      ),
    }));
    setFormError(null);
  };

  const handleRemoveBlock = (index: number) => {
    setContent((prev) => ({
      ...prev,
      [activeLang]: prev[activeLang].filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const parsedMinutes = Number(readMinutes);
    if (!Number.isFinite(parsedMinutes) || parsedMinutes < 1) {
      setFormError(
        pick(
          "يرجى إدخال مدة قراءة صحيحة (دقيقة واحدة على الأقل).",
          "Please enter a valid read time (at least 1 minute).",
        ),
      );
      return;
    }

    const cleanTitle: LocalizedText = {
      ar: title.ar.trim(),
      en: title.en.trim(),
    };
    const cleanDesc: LocalizedText = {
      ar: description.ar.trim(),
      en: description.en.trim(),
    };
    const cleanContent = {
      ar: content.ar
        .map((b) => ({ ...b, text: b.text.trim() }))
        .filter((b) => b.text),
      en: content.en
        .map((b) => ({ ...b, text: b.text.trim() }))
        .filter((b) => b.text),
    };

    if (!cleanTitle.ar || !cleanDesc.ar || cleanContent.ar.length === 0) {
      setActiveLang("ar");
      setFormError(
        pick(
          "يرجى إكمال العنوان والوصف ومحتوى المقال باللغة العربية.",
          "Please complete title, summary, and content in Arabic.",
        ),
      );
      return;
    }

    if (!cleanTitle.en || !cleanDesc.en || cleanContent.en.length === 0) {
      setActiveLang("en");
      setFormError(
        pick(
          "يرجى إكمال العنوان والوصف ومحتوى المقال باللغة الإنجليزية أيضاً.",
          "Please complete title, summary, and content in English as well.",
        ),
      );
      return;
    }

    onSave({
      image: image.trim() || "/images/detail-schedule.webp",
      date: date || new Date().toISOString().slice(0, 10),
      readMinutes: Math.round(parsedMinutes),
      title: cleanTitle,
      description: cleanDesc,
      content: cleanContent,
    });
    onClose();
  };

  const currentBlocks = content[activeLang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-form-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-3xl rounded-3xl overflow-hidden max-h-[82vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-3.5 border-b border-onyx-border flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <FileText className="w-4 h-4" />
            </span>
            <h2
              id="blog-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل المقال", "Edit Article")
                : pick("إضافة مقال جديد", "Add New Article")}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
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
            {/* Column 1: Meta + Image + Title + Short Desc */}
            <div className="md:col-span-6 flex flex-col gap-3">
              {/* Compact Image Picker */}
              <div className="rounded-2xl border border-onyx-border bg-onyx-bg/50 p-3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="relative w-20 h-14 rounded-xl overflow-hidden border border-onyx-border bg-onyx-elevated shrink-0">
                    {!imageError && image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={image}
                        alt={pick("معاينة صورة المقال", "Article image preview")}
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
                        {pick("صورة المقال", "Cover Image")}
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
                        placeholder="/images/detail-schedule.webp"
                        className="w-full rounded-lg border border-onyx-border bg-onyx-bg ps-8 pe-2.5 py-1.5 text-xs text-onyx-text text-left outline-none focus:border-onyx-icon"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-1.5">
                  {BLOG_IMAGE_PRESETS.map((preset) => {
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

              {/* Date + Read Time */}
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-onyx-muted">
                    {pick("تاريخ النشر", "Publish Date")}
                  </span>
                  <input
                    type="date"
                    dir="ltr"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={fieldClass}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-onyx-muted">
                    {pick("مدة القراءة (دقائق)", "Read Time (min)")}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={readMinutes}
                    onChange={(e) => setReadMinutes(e.target.value)}
                    className={fieldClass}
                  />
                </label>
              </div>

              {/* Title */}
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn ? "Article Title (English)" : "عنوان المقال (عربي)"}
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
                    isEn ? "Enter article title..." : "أدخل عنوان المقال..."
                  }
                  className={fieldClass}
                />
              </label>

              {/* Short Description */}
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn ? "Summary (English)" : "وصف مختصر (عربي)"}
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
                      ? "Short summary shown on the blog card..."
                      : "ملخص قصير يظهر على بطاقة المقال..."
                  }
                  className={`${fieldClass} resize-none leading-relaxed`}
                />
              </label>
            </div>

            {/* Column 2: Structured Article Content Blocks */}
            <div className="md:col-span-6 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-onyx-muted">
                  {isEn
                    ? "Article Content (English)"
                    : "محتوى المقال (عربي)"}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleAddBlock("h2")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                  >
                    <Heading2 className="w-3 h-3" />
                    <span>{pick("+ عنوان", "+ Heading")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddBlock("p")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/45 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{pick("+ فقرة", "+ Paragraph")}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pe-1">
                {currentBlocks.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-onyx-border py-8 text-center text-xs text-onyx-muted">
                    {pick(
                      "أضف عنواناً أو فقرة لبدء كتابة محتوى المقال",
                      "Add a heading or paragraph to start writing the article",
                    )}
                  </div>
                ) : (
                  currentBlocks.map((block, idx) => (
                    <div
                      key={idx}
                      dir={isEn ? "ltr" : "rtl"}
                      className="rounded-xl border border-onyx-border bg-onyx-bg/70 p-2.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-onyx-icon">
                          {block.type === "h2" ? (
                            <>
                              <Heading2 className="w-3 h-3" />
                              {isEn ? "Subheading" : "عنوان فرعي"}
                            </>
                          ) : (
                            <>
                              <AlignLeft className="w-3 h-3" />
                              {isEn ? "Paragraph" : "فقرة"}
                            </>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveBlock(idx)}
                          aria-label={pick("حذف القسم", "Remove block")}
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-onyx-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      {block.type === "h2" ? (
                        <input
                          type="text"
                          value={block.text}
                          onChange={(e) =>
                            handleUpdateBlock(idx, e.target.value)
                          }
                          placeholder={
                            isEn ? "Section heading..." : "اكتب العنوان الفرعي..."
                          }
                          className="w-full bg-transparent text-xs sm:text-sm font-bold text-onyx-text outline-none"
                        />
                      ) : (
                        <textarea
                          rows={2}
                          value={block.text}
                          onChange={(e) =>
                            handleUpdateBlock(idx, e.target.value)
                          }
                          placeholder={
                            isEn ? "Write paragraph..." : "اكتب نص الفقرة..."
                          }
                          className="w-full bg-transparent text-xs text-onyx-text/90 outline-none resize-none leading-relaxed"
                        />
                      )}
                    </div>
                  ))
                )}
              </div>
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
                : pick("نشر المقال", "Publish Article")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
