"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCw, Home } from "lucide-react";

import { useLocale } from "@/components/providers/LocaleProvider";

interface ErrorProps {
  error: unknown;
  retry: () => void;
}

export default function DashboardError({ error, retry }: ErrorProps) {
  const { pick } = useLocale();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-onyx-bg bg-onyx-grid flex items-center justify-center p-6">
      <section className="onyx-card max-w-lg w-full rounded-3xl p-8 sm:p-10 text-center flex flex-col items-center gap-5">
        <span className="w-16 h-16 rounded-2xl border border-rose-500/35 bg-rose-500/10 text-rose-400 flex items-center justify-center">
          <AlertTriangle className="w-8 h-8" />
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-onyx-text">
            {pick("حدث خطأ في لوحة التحكم", "Dashboard Error")}
          </h1>
          <p className="text-sm text-onyx-muted leading-relaxed">
            {pick(
              "تعذّر تحميل هذه الصفحة مؤقتاً. جرّب إعادة المحاولة أو العودة إلى الرئيسية.",
              "Unable to load this page right now. Try again or return to the dashboard home.",
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
            <span>{pick("إعادة المحاولة", "Retry")}</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:border-onyx-icon/50"
          >
            <Home className="w-4 h-4 text-onyx-icon" />
            <span>{pick("العودة للرئيسية", "Back to Home")}</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
