"use client";

import { useState, useEffect } from "react";
import {
  X,
  FileText,
  Calendar,
  Clock,
  Pencil,
  Trash2,
} from "lucide-react";
import type { ContentLocale } from "@/data/types";
import type { BlogPostItem } from "@/data/blog";
import { useLocale } from "@/components/providers/LocaleProvider";

interface BlogDetailModalProps {
  item: BlogPostItem | null;
  defaultLocale?: ContentLocale;
  onClose: () => void;
  onEdit: (item: BlogPostItem) => void;
  onDelete: (item: BlogPostItem) => void;
}

export default function BlogDetailModal({
  item,
  defaultLocale = "ar",
  onClose,
  onEdit,
  onDelete,
}: BlogDetailModalProps) {
  const { pick } = useLocale();
  const [lang, setLang] = useState<ContentLocale>(defaultLocale);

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
      aria-labelledby="blog-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-2xl rounded-3xl overflow-hidden max-h-[82vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-onyx-border flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <FileText className="w-4 h-4" />
            </span>
            <h2
              id="blog-detail-title"
              className="text-base font-bold text-onyx-text"
            >
              {pick("عرض المقال", "Article Preview")}
            </h2>
          </div>

          <div className="flex items-center gap-2">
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
                {pick("عربي", "Arabic")}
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
                {pick("إنجليزي", "English")}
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

        {/* Scrollable Body */}
        <div
          dir={isEn ? "ltr" : "rtl"}
          className="p-5 space-y-4 overflow-y-auto min-h-0"
        >
          {/* Compact Top Row: Cover Image + Meta & Title */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            <div className="sm:col-span-5">
              <div className="relative h-36 sm:h-40 w-full rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="sm:col-span-7 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-onyx-muted">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-onyx-border bg-onyx-bg">
                  <Calendar className="w-3 h-3 text-onyx-icon" />
                  {item.date}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-onyx-border bg-onyx-bg">
                  <Clock className="w-3 h-3 text-onyx-icon" />
                  {isEn
                    ? `${item.readMinutes} min read`
                    : `${item.readMinutes} دقائق قراءة`}
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-onyx-text leading-snug">
                {item.title[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-onyx-muted leading-relaxed">
                {item.description[lang]}
              </p>
            </div>
          </div>

          {/* Full Article Content */}
          <div className="rounded-2xl border border-onyx-border bg-onyx-bg/60 p-4 space-y-3">
            {item.content[lang].map((block, idx) =>
              block.type === "h2" ? (
                <h4
                  key={idx}
                  className="text-sm sm:text-base font-bold text-onyx-icon pt-1"
                >
                  {block.text}
                </h4>
              ) : (
                <p
                  key={idx}
                  className="text-xs sm:text-sm leading-relaxed text-onyx-text/90"
                >
                  {block.text}
                </p>
              ),
            )}
          </div>
        </div>

        {/* Footer */}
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
              <span>{pick("تعديل المقال", "Edit Article")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
