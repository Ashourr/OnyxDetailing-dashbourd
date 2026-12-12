import Link from "next/link";
import { Home } from "lucide-react";

export default function DashboardNotFound() {
  return (
    <main className="min-h-screen bg-onyx-bg bg-onyx-grid flex items-center justify-center p-6">
      <section className="onyx-card max-w-lg w-full rounded-3xl p-8 sm:p-10 text-center flex flex-col items-center gap-5">
        <span className="text-7xl sm:text-8xl font-extrabold tracking-tighter bg-gradient-to-b from-onyx-text via-onyx-text/75 to-onyx-icon/30 bg-clip-text text-transparent">
          404
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-onyx-text">
            الصفحة غير موجودة
          </h1>
          <p className="text-sm text-onyx-muted leading-relaxed">
            المسار الذي تحاول الوصول إليه غير متوفر داخل لوحة تحكم أونيكس.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-opacity mt-1"
        >
          <Home className="w-4 h-4" />
          <span>العودة للوحة التحكم</span>
        </Link>
      </section>
    </main>
  );
}
