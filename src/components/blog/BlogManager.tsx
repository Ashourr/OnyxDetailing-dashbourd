"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  FileText,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  useDashboardContent,
  type BlogPostInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ContentLocale } from "@/data/types";
import type { BlogPostItem } from "@/data/blog";
import BlogFormModal from "./BlogFormModal";
import BlogDetailModal from "./BlogDetailModal";

interface BlogManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

export default function BlogManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: BlogManagerProps) {
  const { blogPosts, addBlogPost, updateBlogPost, deleteBlogPost } =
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
  const [editingItem, setEditingItem] = useState<BlogPostItem | null>(null);
  const [viewingItem, setViewingItem] = useState<BlogPostItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<BlogPostItem | null>(null);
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

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return blogPosts;

    return blogPosts.filter(
      (post) =>
        post.title.ar.toLowerCase().includes(q) ||
        post.title.en.toLowerCase().includes(q) ||
        post.description.ar.toLowerCase().includes(q) ||
        post.description.en.toLowerCase().includes(q) ||
        post.date.includes(q),
    );
  }, [blogPosts, searchQuery]);

  const handleSave = (input: BlogPostInput) => {
    if (activeEditingItem) {
      updateBlogPost(activeEditingItem.id, input);
      showToast(
        pick(
          `تم تعديل المقال "${input.title.ar}" بنجاح.`,
          `Updated article "${input.title.en}" successfully.`,
        ),
      );
    } else {
      addBlogPost(input);
      showToast(
        pick(
          `تم نشر المقال "${input.title.ar}" بنجاح.`,
          `Published article "${input.title.en}" successfully.`,
        ),
      );
    }
    setEditingItem(null);
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    const title = deletingItem.title[locale];
    deleteBlogPost(deletingItem.id);
    setDeletingItem(null);
    showToast(pick(`تم حذف المقال "${title}".`, `Deleted article "${title}".`));
  };

  const isEn = displayLang === "en";

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-emerald-500/35 bg-onyx-surface text-sm font-semibold text-onyx-text shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header Banner */}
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
              <FileText className="w-3.5 h-3.5" />
              {pick(
                `المدونة والمقالات (${blogPosts.length} مقالات)`,
                `Blog & Advice (${blogPosts.length} posts)`,
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("إدارة المقالات", "Blog Management")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "انشر وعدّل مقالات ونصائح العناية بالسيارات باللغتين العربية والإنجليزية مع الصور وتفاصيل المقال الكاملة.",
                "Publish and edit car care articles in Arabic & English with cover images and structured sections.",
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
              <span>{pick("إضافة مقال جديد", "Add New Post")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      {filteredPosts.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 text-center text-sm text-onyx-muted">
          {pick(
            "لا توجد مقالات مطابقة للبحث الحالي.",
            "No articles match your search.",
          )}
        </section>
      ) : (
        <section
          aria-label={pick("قائمة المقالات", "Blog articles")}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
        >
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group onyx-card rounded-3xl overflow-hidden flex flex-col hover:border-onyx-icon/45 transition-all"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/9] w-full bg-onyx-elevated overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title[displayLang]}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <div className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/70 border border-white/15 backdrop-blur-md text-[11px] font-semibold text-white">
                  <Calendar className="w-3 h-3 text-cyan-300" />
                  <span>{post.date}</span>
                </div>

                <div className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/70 border border-white/15 backdrop-blur-md text-[11px] font-semibold text-white">
                  <Clock className="w-3 h-3 text-cyan-300" />
                  <span>
                    {isEn
                      ? `${post.readMinutes} min read`
                      : `${post.readMinutes} دقائق`}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col gap-4">
                <div dir={isEn ? "ltr" : "rtl"} className="space-y-1.5 flex-1">
                  <h2 className="text-lg font-extrabold text-onyx-text group-hover:text-onyx-icon transition-colors leading-snug">
                    {post.title[displayLang]}
                  </h2>
                  <p className="text-xs sm:text-sm text-onyx-muted leading-relaxed line-clamp-2">
                    {post.description[displayLang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-onyx-border/80 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewingItem(post)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{pick("عرض", "View")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(post);
                      setFormOpen(true);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-all cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{pick("تعديل", "Edit")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeletingItem(post)}
                    aria-label={pick(
                      `حذف المقال ${post.title.ar}`,
                      `Delete article ${post.title.en}`,
                    )}
                    title={pick("حذف", "Delete")}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {isFormOpen && (
        <BlogFormModal
          key={activeEditingItem?.id ?? "new-blog"}
          initialItem={activeEditingItem}
          onClose={closeFormModal}
          onSave={handleSave}
        />
      )}

      <BlogDetailModal
        key={viewingItem ? `${viewingItem.id}-${displayLang}` : "closed"}
        item={viewingItem}
        defaultLocale={displayLang}
        onClose={() => setViewingItem(null)}
        onEdit={(post) => {
          setEditingItem(post);
          setFormOpen(true);
        }}
        onDelete={(post) => setDeletingItem(post)}
      />

      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-blog-title"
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
                  id="delete-blog-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {pick("تأكيد حذف المقال", "Confirm Delete Post")}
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
                {pick("هل أنت متأكد من حذف المقال", "Are you sure you want to delete")}{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingItem.title[locale]}&quot;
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
