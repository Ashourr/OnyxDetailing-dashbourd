"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  CheckCheck,
  LogOut,
} from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { RECENT_NOTIFICATIONS } from "@/data/dashboard";

interface NavbarProps {
  onOpenMobileMenu: () => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onOpenQuickAdd: () => void;
  searchPlaceholder?: string;
  hideSearch?: boolean;
  primaryActionLabel?: string;
  hidePrimaryAction?: boolean;
}

export default function Navbar({
  onOpenMobileMenu,
  searchQuery,
  onSearchChange,
  onOpenQuickAdd,
  searchPlaceholder = "ابحث بالعميل، السيارة، أو رقم الحجز...",
  hideSearch = false,
  primaryActionLabel = "حجز جديد",
  hidePrimaryAction = false,
}: NavbarProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { admin, logout } = useAuth();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(() =>
    RECENT_NOTIFICATIONS.map((n) => ({ ...n })),
  );
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <header className="sticky top-0 z-30 h-16 lg:h-[72px] border-b border-onyx-border bg-onyx-bg/85 backdrop-blur-xl">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Right side: Mobile menu + Search */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="فتح القائمة الجانبية"
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-onyx-border bg-onyx-surface text-onyx-text hover:border-onyx-icon/50 transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search input */}
          {!hideSearch && (
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-onyx-muted pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full h-10 ps-10 pe-4 rounded-xl border border-onyx-border bg-onyx-surface text-sm text-onyx-text placeholder:text-onyx-muted/65 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all"
              />
            </div>
          )}
        </div>

        {/* Left side: Quick Add, Notifications, Theme, Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick add action */}
          {!hidePrimaryAction && (
            <button
              type="button"
              onClick={onOpenQuickAdd}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{primaryActionLabel}</span>
            </button>
          )}

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="الإشعارات"
              aria-expanded={notifOpen}
              className="relative w-10 h-10 flex items-center justify-center rounded-xl border border-onyx-border bg-onyx-surface text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-all cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-2 end-2 w-2 h-2 rounded-full bg-onyx-icon ring-2 ring-onyx-surface" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute end-0 mt-2 w-80 sm:w-96 rounded-2xl border border-onyx-border bg-onyx-surface shadow-2xl overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-onyx-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-onyx-text">
                      الإشعارات
                    </h3>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-onyx-icon/15 text-onyx-icon">
                        {unreadCount} جديد
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllRead}
                      className="inline-flex items-center gap-1 text-xs font-medium text-onyx-icon hover:underline cursor-pointer"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>قراءة الكل</span>
                    </button>
                  )}
                </div>

                <ul className="divide-y divide-onyx-border/70 max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={`px-4 py-3.5 transition-colors hover:bg-onyx-phone/60 ${
                        n.unread ? "bg-onyx-icon/[0.04]" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-onyx-text">
                          {n.title}
                        </p>
                        {n.unread && (
                          <span className="w-2 h-2 rounded-full bg-onyx-icon mt-1.5 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-onyx-muted mt-1 leading-relaxed">
                        {n.detail}
                      </p>
                      <p className="text-[11px] text-onyx-muted/75 mt-1.5">
                        {n.time}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "التبديل للوضع الليلي"
                : "التبديل للوضع النهاري"
            }
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-onyx-border bg-onyx-surface text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-all cursor-pointer"
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          {/* Admin Profile */}
          <Link
            href="/settings"
            title="إعدادات الحساب"
            className="hidden md:flex items-center gap-2.5 ps-2.5 pe-3 h-10 rounded-xl border border-onyx-border bg-onyx-surface hover:border-onyx-icon/50 transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-onyx-icon/15 border border-onyx-icon/35 flex items-center justify-center text-xs font-bold text-onyx-icon">
              {admin.name.trim().slice(0, 2) || "أد"}
            </div>
            <div className="leading-tight max-w-[140px]">
              <p className="text-xs font-bold text-onyx-text truncate">
                {admin.name}
              </p>
              <p className="text-[10px] text-onyx-muted truncate">
                {admin.email}
              </p>
            </div>
          </Link>

          {/* Logout Button */}
          <button
            type="button"
            onClick={() => {
              logout();
              router.replace("/login");
            }}
            title="تسجيل الخروج"
            aria-label="تسجيل الخروج"
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
