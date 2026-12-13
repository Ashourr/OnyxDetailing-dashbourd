"use client";

import { useState, useEffect } from "react";
import {
  X,
  Images,
  Pencil,
  Trash2,
  Sparkles,
  Columns2,
  SlidersHorizontal,
} from "lucide-react";
import type { ContentLocale } from "@/data/types";
import type { GalleryItem } from "@/data/gallery";
import { useLocale } from "@/components/providers/LocaleProvider";
import BeforeAfterPreview from "./BeforeAfterPreview";

interface GalleryDetailModalProps {
  item: GalleryItem | null;
  defaultLocale?: ContentLocale;
  onClose: () => void;
  onEdit: (item: GalleryItem) => void;
  onDelete: (item: GalleryItem) => void;
}

export default function GalleryDetailModal({
  item,
  defaultLocale = "ar",
  onClose,
  onEdit,
  onDelete,
}: GalleryDetailModalProps) {
  const { pick } = useLocale();
  const [lang, setLang] = useState<ContentLocale>(defaultLocale);
  const [viewMode, setViewMode] = useState<"side" | "slider">("side");

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isEn = lang === "en";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-2xl rounded-3xl overflow-hidden max-h-[82vh] flex flex-col"
      >
        {/* Compact Header */}
        <div className="px-5 py-3.5 border-b border-onyx-border flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <Images className="w-4 h-4" />
            </span>
            <h2
              id="gallery-detail-title"
              className="text-base font-bold text-onyx-text"
            >
              {pick("تفاصيل العمل", "Gallery Item Details")}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Side-by-side vs Slider toggle */}
            <div className="inline-flex p-0.5 rounded-xl border border-onyx-border bg-onyx-bg">
              <button
                type="button"
                onClick={() => setViewMode("side")}
                title={pick("قبل وبعد جنباً إلى جنب", "Side-by-Side Before & After")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  viewMode === "side"
                    ? "bg-onyx-elevated text-onyx-icon"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {pick("جنباً لجنب", "Side-by-Side")}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("slider")}
                title={pick("مقارنة بالسحب", "Interactive Slider")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  viewMode === "slider"
                    ? "bg-onyx-elevated text-onyx-icon"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {pick("مقارنة", "Slider")}
                </span>
              </button>
            </div>

            {/* AR / EN Switcher */}
            <div className="inline-flex p-0.5 rounded-xl border border-onyx-border bg-onyx-bg">
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  lang === "ar"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("عربي", "AR")}
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("إنجليزي", "EN")}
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

        {/* Compact Body */}
        <div className="p-5 space-y-4 overflow-y-auto min-h-0">
          {/* Images Section */}
          {viewMode === "side" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative h-44 sm:h-48 rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.beforeImage}
                  alt={`${item.title[lang]} - ${isEn ? "Before" : "قبل"}`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 start-2.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-black/70 text-white border border-white/15 backdrop-blur-md">
                  {isEn ? "Before" : "قبل"}
                </span>
              </div>

              <div className="relative h-44 sm:h-48 rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.afterImage}
                  alt={`${item.title[lang]} - ${isEn ? "After" : "بعد"}`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 start-2.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-onyx-primary/90 text-onyx-primary-text border border-white/15 backdrop-blur-md">
                  {isEn ? "After" : "بعد"}
                </span>
              </div>
            </div>
          ) : (
            <BeforeAfterPreview
              beforeImage={item.beforeImage}
              afterImage={item.afterImage}
              beforeLabel={isEn ? "Before" : "قبل"}
              afterLabel={isEn ? "After" : "بعد"}
              alt={item.title[lang]}
              heightClass="h-52 sm:h-56"
            />
          )}

          {/* Title + Service Name */}
          <div
            dir={isEn ? "ltr" : "rtl"}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-onyx-muted">
                {isEn ? "Title" : "العنوان"}
              </p>
              <p className="text-base font-extrabold text-onyx-text">
                {item.title[lang]}
              </p>
            </div>

            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 space-y-1">
              <p className="text-[11px] font-semibold text-onyx-muted inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-onyx-icon" />
                <span>{isEn ? "Service" : "اسم الخدمة"}</span>
              </p>
              <p className="text-sm sm:text-base font-bold text-onyx-icon">
                {item.serviceName[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Compact Footer */}
        <div className="px-5 py-3.5 border-t border-onyx-border flex items-center justify-between gap-2 shrink-0 bg-onyx-surface">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDelete(item);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-rose-500/35 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{pick("حذف", "Delete")}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
            >
              {pick("إغلاق", "Close")}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(item);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_6px_18px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{pick("تعديل", "Edit")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
