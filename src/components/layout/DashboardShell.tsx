"use client";

import { useState, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Sidebar, { type NavSection } from "./Sidebar";
import Navbar from "./Navbar";
import { useAuth } from "@/components/providers/AuthProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { LocalizedText } from "@/data/types";

type BilingualString = string | LocalizedText;

interface DashboardShellProps {
  searchPlaceholder?: BilingualString;
  hideSearch?: boolean;
  primaryActionLabel?: BilingualString;
  hidePrimaryAction?: boolean;
  onPrimaryAction?: () => void;
  children: (props: {
    searchQuery: string;
    activeSection: NavSection;
    quickAddOpen: boolean;
    onCloseQuickAdd: () => void;
    onPendingCountChange: (count: number) => void;
  }) => ReactNode;
}

export default function DashboardShell({
  searchPlaceholder,
  hideSearch,
  primaryActionLabel,
  hidePrimaryAction,
  onPrimaryAction,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const { locale, pick } = useLocale();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(1);

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      router.replace("/login");
    }
  }, [hydrated, isAuthenticated, router]);

  if (!hydrated || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-onyx-bg text-onyx-text flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-onyx-icon border-t-transparent animate-spin" />
          <p className="text-xs font-semibold text-onyx-muted">
            {pick("جاري التحقق من الجلسة...", "Verifying session...")}
          </p>
        </div>
      </div>
    );
  }

  const resolvedSearchPlaceholder =
    typeof searchPlaceholder === "string"
      ? searchPlaceholder
      : searchPlaceholder
        ? searchPlaceholder[locale]
        : undefined;

  const resolvedPrimaryActionLabel =
    typeof primaryActionLabel === "string"
      ? primaryActionLabel
      : primaryActionLabel
        ? primaryActionLabel[locale]
        : undefined;

  return (
    <div className="min-h-screen bg-onyx-bg text-onyx-text">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        pendingCount={pendingCount}
      />

      <div
        className={`min-h-screen min-w-0 flex flex-col transition-all duration-300 ${
          collapsed ? "lg:ps-[82px]" : "lg:ps-[272px]"
        }`}
      >
        <Navbar
          onOpenMobileMenu={() => setMobileOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenQuickAdd={() => {
            if (onPrimaryAction) {
              onPrimaryAction();
            } else {
              setQuickAddOpen(true);
            }
          }}
          searchPlaceholder={resolvedSearchPlaceholder}
          hideSearch={hideSearch}
          primaryActionLabel={resolvedPrimaryActionLabel}
          hidePrimaryAction={hidePrimaryAction}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children({
            searchQuery,
            activeSection,
            quickAddOpen,
            onCloseQuickAdd: () => setQuickAddOpen(false),
            onPendingCountChange: setPendingCount,
          })}
        </main>
      </div>
    </div>
  );
}
