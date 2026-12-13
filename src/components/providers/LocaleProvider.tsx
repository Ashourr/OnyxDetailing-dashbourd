"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { ContentLocale } from "@/data/types";

const STORAGE_KEY = "onyx-dashboard-locale";

let clientLocale: ContentLocale | null = null;
const listeners = new Set<() => void>();

function readClientLocale(): ContentLocale {
  if (clientLocale) return clientLocale;
  let saved: ContentLocale = "ar";
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "en" || raw === "ar") {
      saved = raw;
    } else if (typeof document !== "undefined") {
      const htmlLang = document.documentElement.getAttribute("lang");
      if (htmlLang === "en" || htmlLang === "ar") saved = htmlLang;
    }
  } catch {
    // Ignore storage errors
  }
  clientLocale = saved;
  return clientLocale;
}

function writeClientLocale(next: ContentLocale) {
  clientLocale = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors
  }
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("lang", next);
    document.documentElement.setAttribute("dir", next === "ar" ? "rtl" : "ltr");
  }
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

interface LocaleContextValue {
  locale: ContentLocale;
  isRtl: boolean;
  isEn: boolean;
  setLocale: (next: ContentLocale) => void;
  toggleLocale: () => void;
  pick: <T = string>(ar: T, en: T) => T;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    readClientLocale,
    () => "ar" as ContentLocale,
  );

  useEffect(() => {
    document.documentElement.setAttribute("lang", locale);
    document.documentElement.setAttribute(
      "dir",
      locale === "ar" ? "rtl" : "ltr",
    );
  }, [locale]);

  const setLocale = useCallback((next: ContentLocale) => {
    writeClientLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    const current = readClientLocale();
    writeClientLocale(current === "ar" ? "en" : "ar");
  }, []);

  const pick = useCallback(
    <T = string,>(ar: T, en: T): T => (locale === "en" ? en : ar),
    [locale],
  );

  return (
    <LocaleContext.Provider
      value={{
        locale,
        isRtl: locale === "ar",
        isEn: locale === "en",
        setLocale,
        toggleLocale,
        pick,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
