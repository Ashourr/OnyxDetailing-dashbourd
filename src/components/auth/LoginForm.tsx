"use client";

import { useState, useEffect, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Sun,
  Moon,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { DEFAULT_ADMIN_ACCOUNT } from "@/data/auth";

const fieldClass =
  "w-full h-11 rounded-xl border border-onyx-border bg-onyx-bg ps-10 pe-4 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function LoginForm() {
  const router = useRouter();
  const { hydrated, isAuthenticated, login } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (hydrated && isAuthenticated) {
      router.replace("/");
    }
  }, [hydrated, isAuthenticated, router]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = login(identifier, password);
    if (!res.ok) {
      setError(res.error ?? "تعذر تسجيل الدخول.");
      return;
    }
    setError(null);
    router.replace("/");
  };

  const fillDemo = () => {
    setIdentifier(DEFAULT_ADMIN_ACCOUNT.email);
    setPassword(DEFAULT_ADMIN_ACCOUNT.password);
    setError(null);
  };

  return (
    <main className="relative min-h-screen bg-onyx-bg text-onyx-text flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Subtle Grid & Cyan Glow Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-onyx-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 start-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
        }}
      />

      {/* Top Corner Theme Switcher */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          theme === "light" ? "التبديل للوضع الليلي" : "التبديل للوضع النهاري"
        }
        className="fixed top-5 end-5 z-20 w-10 h-10 flex items-center justify-center rounded-xl border border-onyx-border bg-onyx-surface text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-all cursor-pointer"
      >
        {theme === "light" ? (
          <Moon className="w-4 h-4" />
        ) : (
          <Sun className="w-4 h-4" />
        )}
      </button>

      {/* Login Card */}
      <section className="relative z-10 onyx-card w-full max-w-md rounded-3xl p-6 sm:p-8 flex flex-col gap-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-onyx-icon/35 shadow-[0_10px_28px_-10px_var(--onyx-glow)]">
            <Image
              src="/images/logo.webp"
              alt="Onyx Detailing"
              fill
              sizes="56px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold tracking-wider uppercase text-onyx-icon">
              Onyx Admin Panel
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-onyx-text">
              تسجيل الدخول للوحة التحكم
            </h1>
            <p className="text-xs sm:text-sm text-onyx-muted">
              أدخل الاسم أو البريد الإلكتروني وكلمة المرور للمتابعة
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-500 dark:text-rose-400"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-onyx-muted">
              الاسم أو البريد الإلكتروني
            </span>
            <div className="relative">
              <User className="w-4 h-4 text-onyx-muted pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="text"
                autoComplete="username"
                required
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  setError(null);
                }}
                placeholder="مدير أونيكس أو admin@onyxdetailing.com"
                className={fieldClass}
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-onyx-muted">
              كلمة المرور
            </span>
            <div className="relative">
              <Lock className="w-4 h-4 text-onyx-muted pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="••••••••"
                className={`${fieldClass} pe-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                }
                className="absolute top-1/2 -translate-y-1/2 end-3 text-onyx-muted hover:text-onyx-text transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </label>

          <button
            type="submit"
            className="mt-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-bold bg-onyx-primary text-onyx-primary-text shadow-[0_10px_26px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>تسجيل الدخول</span>
          </button>
        </form>

        {/* Helpful Default Credentials Hint */}
        <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-onyx-icon">
              <Sparkles className="w-3.5 h-3.5" />
              البيانات الافتراضية للتجربة
            </span>
            <button
              type="button"
              onClick={fillDemo}
              className="text-[11px] font-bold text-onyx-icon hover:underline cursor-pointer"
            >
              تعبئة تلقائية
            </button>
          </div>
          <div className="text-[11px] text-onyx-muted space-y-0.5 leading-relaxed">
            <p>
              الاسم:{" "}
              <span className="font-semibold text-onyx-text">
                {DEFAULT_ADMIN_ACCOUNT.name}
              </span>{" "}
              أو الإيميل:{" "}
              <span dir="ltr" className="font-mono font-semibold text-onyx-text">
                {DEFAULT_ADMIN_ACCOUNT.email}
              </span>
            </p>
            <p>
              كلمة المرور:{" "}
              <span dir="ltr" className="font-mono font-semibold text-onyx-text">
                {DEFAULT_ADMIN_ACCOUNT.password}
              </span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
