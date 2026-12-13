"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
  BadgeDollarSign,
  Images,
  Info,
  ListOrdered,
  HelpCircle,
  FileText,
  MessageSquarePlus,
  Star,
  Settings,
  ExternalLink,
  PanelRightClose,
  PanelRightOpen,
  X,
  Truck,
} from "lucide-react";
import { useDashboardContent } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { LocalizedText } from "@/data/types";

export type NavSection =
  | "overview"
  | "home"
  | "trust-ticker"
  | "bookings"
  | "services"
  | "pricing"
  | "customers"
  | "gallery"
  | "about"
  | "process"
  | "questions"
  | "blog"
  | "review-requests"
  | "reviews"
  | "settings";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  pendingCount: number;
}

const mainNav: {
  id: NavSection;
  label: LocalizedText;
  href: string;
  icon: typeof LayoutDashboard;
  badgeKey?: "pending";
}[] = [
  {
    id: "overview",
    label: { ar: "لوحة التحكم", en: "Dashboard" },
    href: "/",
    icon: LayoutDashboard,
  },
  {
    id: "home",
    label: { ar: "الصفحة الرئيسية", en: "Home Hero" },
    href: "/home-content",
    icon: Home,
  },
  {
    id: "trust-ticker",
    label: { ar: "شريط الثقة", en: "Trust Ticker" },
    href: "/trust-ticker",
    icon: ShieldCheck,
  },
  {
    id: "services",
    label: { ar: "الخدمات", en: "Services" },
    href: "/services",
    icon: Sparkles,
  },
  {
    id: "pricing",
    label: { ar: "الأسعار", en: "Pricing" },
    href: "/pricing",
    icon: BadgeDollarSign,
  },
  {
    id: "bookings",
    label: { ar: "الحجوزات", en: "Bookings" },
    href: "/bookings",
    icon: CalendarCheck,
    badgeKey: "pending",
  },
];

const contentNav: {
  id: NavSection;
  label: LocalizedText;
  href: string;
  icon: typeof Images;
  badgeKey?: "pendingReviews";
}[] = [
  {
    id: "gallery",
    label: { ar: "معرض الأعمال", en: "Gallery" },
    href: "/gallery",
    icon: Images,
  },
  {
    id: "about",
    label: { ar: "معلومات عنا", en: "About Us" },
    href: "/about",
    icon: Info,
  },
  {
    id: "process",
    label: { ar: "خطوات العمل", en: "Process" },
    href: "/process",
    icon: ListOrdered,
  },
  {
    id: "questions",
    label: { ar: "الأسئلة الشائعة", en: "Questions (FAQ)" },
    href: "/questions",
    icon: HelpCircle,
  },
  {
    id: "blog",
    label: { ar: "المقالات", en: "Blog" },
    href: "/blog",
    icon: FileText,
  },
  {
    id: "review-requests",
    label: { ar: "طلبات التقييمات", en: "Review Requests" },
    href: "/reviews/requests",
    icon: MessageSquarePlus,
    badgeKey: "pendingReviews",
  },
  {
    id: "reviews",
    label: { ar: "التقييمات", en: "Reviews" },
    href: "/reviews",
    icon: Star,
  },
  {
    id: "settings",
    label: { ar: "الإعدادات", en: "Settings" },
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  activeSection,
  onSelectSection,
  pendingCount,
}: SidebarProps) {
  const pathname = usePathname();
  const { locale, isRtl, pick } = useLocale();
  const { reviews, bookings } = useDashboardContent();
  const pendingBookingsCount =
    bookings.filter((b) => b.status === "pending").length || pendingCount;
  const pendingReviewsCount = reviews.filter(
    (r) => r.status === "pending",
  ).length;

  const isItemActive = (item: { id: NavSection; href: string }) => {
    if (item.href === "/") {
      return pathname === "/" && activeSection === "overview";
    }
    if (item.href.startsWith("/#")) {
      return pathname === "/" && activeSection === item.id;
    }
    return pathname === item.href;
  };

  const handleSelect = (id: NavSection) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const mobileClosedClass = isRtl
    ? "translate-x-full lg:translate-x-0"
    : "-translate-x-full lg:translate-x-0";

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        aria-hidden="true"
        onClick={onCloseMobile}
        className={`fixed inset-0 z-40 bg-black/65 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        aria-label={pick("القائمة الجانبية", "Sidebar navigation")}
        className={`fixed top-0 bottom-0 start-0 z-50 flex flex-col border-e border-onyx-border bg-onyx-surface transition-all duration-300 ${
          collapsed ? "lg:w-[82px]" : "lg:w-[272px]"
        } w-[276px] ${mobileOpen ? "translate-x-0" : mobileClosedClass}`}
      >
        {/* Top brand bar */}
        <div className="h-16 lg:h-[72px] px-4 flex items-center justify-between border-b border-onyx-border shrink-0">
          <Link
            href="/"
            onClick={() => handleSelect("overview")}
            className="flex items-center gap-2.5 min-w-0"
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-onyx-border shrink-0 shadow-sm">
              <Image
                src="/images/logo.webp"
                alt="Onyx Detailing"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-base font-bold tracking-tight text-onyx-text leading-tight truncate">
                  Onyx <span className="text-onyx-icon">Admin</span>
                </p>
                <p className="text-[11px] text-onyx-muted truncate">
                  {pick("لوحة إدارة الاستوديو", "Studio Control Panel")}
                </p>
              </div>
            )}
          </Link>

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={
              collapsed
                ? pick("توسيع القائمة", "Expand sidebar")
                : pick("طي القائمة", "Collapse sidebar")
            }
            className="hidden lg:flex w-8 h-8 items-center justify-center rounded-lg border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-colors cursor-pointer shrink-0"
          >
            {collapsed ? (
              <PanelRightOpen className="w-4 h-4 ltr:rotate-180" />
            ) : (
              <PanelRightClose className="w-4 h-4 ltr:rotate-180" />
            )}
          </button>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={pick("إغلاق القائمة", "Close menu")}
            className="lg:hidden flex w-8 h-8 items-center justify-center rounded-lg border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-5 flex flex-col gap-6">
          {/* Group 1: Main */}
          <div>
            {!collapsed && (
              <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider uppercase text-onyx-muted/80">
                {pick("الإدارة الرئيسية", "Main Management")}
              </p>
            )}
            <ul className="flex flex-col gap-1">
              {mainNav.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item);
                const labelText = item.label[locale];
                const showBadge =
                  item.badgeKey === "pending" && pendingBookingsCount > 0;

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => handleSelect(item.id)}
                      title={collapsed ? labelText : undefined}
                      className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        collapsed ? "lg:justify-center" : ""
                      } ${
                        active
                          ? "bg-onyx-icon/15 text-onyx-icon border border-onyx-icon/30 shadow-[0_6px_20px_-10px_var(--onyx-glow)]"
                          : "text-onyx-muted border border-transparent hover:text-onyx-text hover:bg-onyx-phone"
                      }`}
                    >
                      <Icon
                        className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                          active
                            ? "text-onyx-icon"
                            : "text-onyx-muted group-hover:text-onyx-text"
                        }`}
                      />
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{labelText}</span>
                          {showBadge && (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-onyx-primary text-onyx-primary-text">
                              {pendingBookingsCount}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Group 2: Studio Content */}
          <div>
            {!collapsed && (
              <p className="px-3 mb-2 text-[11px] font-semibold tracking-wider uppercase text-onyx-muted/80">
                {pick("المحتوى والنظام", "Content & System")}
              </p>
            )}
            <ul className="flex flex-col gap-1">
              {contentNav.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item);
                const labelText = item.label[locale];
                const showReviewBadge =
                  item.badgeKey === "pendingReviews" &&
                  pendingReviewsCount > 0;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => handleSelect(item.id)}
                      title={collapsed ? labelText : undefined}
                      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        collapsed ? "lg:justify-center" : ""
                      } ${
                        active
                          ? "bg-onyx-icon/15 text-onyx-icon border border-onyx-icon/30"
                          : "text-onyx-muted border border-transparent hover:text-onyx-text hover:bg-onyx-phone"
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px] shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{labelText}</span>
                          {showReviewBadge && (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-amber-400 text-slate-950">
                              {pendingReviewsCount}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Studio Live Card + Website Link */}
        <div className="p-3 border-t border-onyx-border flex flex-col gap-2.5 shrink-0">
          {!collapsed && (
            <div className="rounded-2xl border border-onyx-icon/25 bg-onyx-icon/10 p-3.5 flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-onyx-surface border border-onyx-icon/35 flex items-center justify-center text-onyx-icon shrink-0">
                <Truck className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-xs font-bold text-onyx-text truncate">
                    {pick("2 وحدات نشطة الآن", "2 Active Vans Now")}
                  </p>
                </div>
                <p className="text-[11px] text-onyx-muted truncate mt-0.5">
                  {pick("فينيكس وتيمبي · جدول اليوم", "Phoenix & Tempe · Today")}
                </p>
              </div>
            </div>
          )}

          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noreferrer"
            title={
              collapsed
                ? pick("فتح الموقع الرئيسي", "Open main website")
                : undefined
            }
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-onyx-border bg-onyx-bg text-xs font-semibold text-onyx-muted hover:text-onyx-icon hover:border-onyx-icon/50 transition-all ${
              collapsed ? "lg:justify-center" : "justify-between"
            }`}
          >
            {!collapsed && (
              <span>{pick("فتح الموقع الرئيسي", "Open Main Website")}</span>
            )}
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </aside>
    </>
  );
}
