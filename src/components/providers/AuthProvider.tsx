"use client";

import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { DEFAULT_ADMIN_ACCOUNT, type AdminAccount } from "@/data/auth";

const ACCOUNT_STORAGE_KEY = "onyx-dashboard-admin-account";
const SESSION_STORAGE_KEY = "onyx-dashboard-session";

interface AuthSnapshot {
  hydrated: boolean;
  isAuthenticated: boolean;
  account: AdminAccount;
}

const SERVER_SNAPSHOT: AuthSnapshot = {
  hydrated: false,
  isAuthenticated: false,
  account: DEFAULT_ADMIN_ACCOUNT,
};

let clientSnapshot: AuthSnapshot | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function readClientSnapshot(): AuthSnapshot {
  if (clientSnapshot) return clientSnapshot;

  let account: AdminAccount = DEFAULT_ADMIN_ACCOUNT;
  let isAuthenticated = false;

  try {
    const rawAccount = localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (rawAccount) {
      const parsed = JSON.parse(rawAccount) as Partial<AdminAccount>;
      if (parsed.name && parsed.email && parsed.password) {
        account = {
          name: parsed.name,
          email: parsed.email,
          password: parsed.password,
          role: parsed.role || "Admin",
        };
      }
    }

    isAuthenticated = localStorage.getItem(SESSION_STORAGE_KEY) === "true";
  } catch {
    // Ignore storage errors
  }

  clientSnapshot = {
    hydrated: true,
    isAuthenticated,
    account,
  };
  return clientSnapshot;
}

function setClientSnapshot(next: AuthSnapshot) {
  clientSnapshot = next;
  try {
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(next.account));
    localStorage.setItem(
      SESSION_STORAGE_KEY,
      next.isAuthenticated ? "true" : "false",
    );
  } catch {
    // Ignore storage errors
  }
  notifyListeners();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export interface UpdateAdminCredentialsInput {
  name: string;
  email: string;
  currentPassword?: string;
  newPassword?: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  hydrated: boolean;
  isAuthenticated: boolean;
  admin: Omit<AdminAccount, "password">;
  login: (identifier: string, password: string) => AuthResult;
  logout: () => void;
  updateAdminCredentials: (input: UpdateAdminCredentialsInput) => AuthResult;
  resetAdminCredentials: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    readClientSnapshot,
    () => SERVER_SNAPSHOT,
  );

  const login = useCallback((identifier: string, password: string): AuthResult => {
    const current = readClientSnapshot();
    const cleanId = identifier.trim().toLowerCase();
    const cleanPass = password;

    if (!cleanId || !cleanPass) {
      return {
        ok: false,
        error: "يرجى إدخال الاسم أو البريد الإلكتروني وكلمة المرور.",
      };
    }

    const matchesName = current.account.name.trim().toLowerCase() === cleanId;
    const matchesEmail = current.account.email.trim().toLowerCase() === cleanId;
    const matchesPassword = current.account.password === cleanPass;

    if ((!matchesName && !matchesEmail) || !matchesPassword) {
      return {
        ok: false,
        error: "بيانات الدخول غير صحيحة. تأكد من الاسم/البريد وكلمة المرور.",
      };
    }

    setClientSnapshot({
      ...current,
      isAuthenticated: true,
    });
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    const current = readClientSnapshot();
    setClientSnapshot({
      ...current,
      isAuthenticated: false,
    });
  }, []);

  const updateAdminCredentials = useCallback(
    (input: UpdateAdminCredentialsInput): AuthResult => {
      const current = readClientSnapshot();
      const cleanName = input.name.trim();
      const cleanEmail = input.email.trim();

      if (!cleanName || !cleanEmail) {
        return {
          ok: false,
          error: "يرجى إدخال الاسم والبريد الإلكتروني.",
        };
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        return {
          ok: false,
          error: "يرجى إدخال بريد إلكتروني صحيح.",
        };
      }

      let nextPassword = current.account.password;

      if (input.newPassword && input.newPassword.length > 0) {
        if (!input.currentPassword) {
          return {
            ok: false,
            error: "يرجى إدخال كلمة المرور الحالية لتأكيد تغيير كلمة المرور.",
          };
        }
        if (input.currentPassword !== current.account.password) {
          return {
            ok: false,
            error: "كلمة المرور الحالية غير صحيحة.",
          };
        }
        if (input.newPassword.length < 6) {
          return {
            ok: false,
            error: "كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.",
          };
        }
        nextPassword = input.newPassword;
      }

      setClientSnapshot({
        ...current,
        account: {
          ...current.account,
          name: cleanName,
          email: cleanEmail,
          password: nextPassword,
        },
      });
      return { ok: true };
    },
    [],
  );

  const resetAdminCredentials = useCallback(() => {
    const current = readClientSnapshot();
    setClientSnapshot({
      ...current,
      account: DEFAULT_ADMIN_ACCOUNT,
    });
  }, []);

  const admin = {
    name: snapshot.account.name,
    email: snapshot.account.email,
    role: snapshot.account.role,
  };

  return (
    <AuthContext.Provider
      value={{
        hydrated: snapshot.hydrated,
        isAuthenticated: snapshot.isAuthenticated,
        admin,
        login,
        logout,
        updateAdminCredentials,
        resetAdminCredentials,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
