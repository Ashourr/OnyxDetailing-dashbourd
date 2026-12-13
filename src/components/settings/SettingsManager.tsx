"use client";

import {
  useState,
  useRef,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  Settings,
  Save,
  RotateCcw,
  Upload,
  CheckCircle2,
  Building2,
  Clock,
  Sliders,
  Phone,
  Mail,
  MapPin,
  Plus,
  Trash2,
  Sun,
  Moon,
  Image as ImageIcon,
  MessageCircle,
  ShieldAlert,
  KeyRound,
  User,
  Lock,
  Eye,
  EyeOff,
  Languages,
} from "lucide-react";
import { useDashboardContent } from "@/components/providers/DashboardContentProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { localizeUpdatedAt } from "@/data/dashboard";
import {
  INITIAL_SITE_SETTINGS,
  type ServiceCity,
  type SiteSettings,
} from "@/data/settings";

type SettingsTab = "brand" | "hours" | "account" | "preferences";

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2.5 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

const TABS: { key: SettingsTab; label: string; icon: typeof Building2 }[] = [
  { key: "brand", label: "العلامة والتواصل", icon: Building2 },
  { key: "hours", label: "ساعات العمل والمناطق", icon: Clock },
  { key: "account", label: "حساب المدير وكلمة المرور", icon: KeyRound },
  { key: "preferences", label: "المظهر والتفضيلات", icon: Sliders },
];

export default function SettingsManager() {
  const { siteSettings, updateSiteSettings, resetSiteSettings } =
    useDashboardContent();
  const { theme, setTheme } = useTheme();
  const { admin, updateAdminCredentials } = useAuth();
  const { locale, isEn, isRtl, setLocale, pick } = useLocale();

  const [activeTab, setActiveTab] = useState<SettingsTab>("brand");

  // Admin account credentials state
  const [adminName, setAdminName] = useState(admin.name);
  const [adminEmail, setAdminEmail] = useState(admin.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [draft, setDraft] = useState<Omit<SiteSettings, "updatedAt">>({
    logo: siteSettings.logo,
    brandName: { ...siteSettings.brandName },
    phone: siteSettings.phone,
    whatsapp: siteSettings.whatsapp,
    email: siteSettings.email,
    location: { ...siteSettings.location },
    footerDescription: { ...siteSettings.footerDescription },
    workingHours: {
      weekdays: { ...siteSettings.workingHours.weekdays },
      saturday: { ...siteSettings.workingHours.saturday },
      sunday: { ...siteSettings.workingHours.sunday },
    },
    cities: siteSettings.cities.map((c) => ({
      id: c.id,
      name: { ...c.name },
    })),
    preferences: { ...siteSettings.preferences },
  });

  const [newCityAr, setNewCityAr] = useState("");
  const [newCityEn, setNewCityEn] = useState("");
  const [logoError, setLogoError] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraft((prev) => ({ ...prev, logo: reader.result as string }));
        setLogoError(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCity = () => {
    const ar = newCityAr.trim();
    const en = newCityEn.trim();
    if (!ar || !en) {
      setFormError(
        pick(
          "يرجى إدخال اسم المدينة بالعربية والإنجليزية معاً.",
          "Please enter the city name in both Arabic and English.",
        ),
      );
      return;
    }
    const created: ServiceCity = {
      id: `city-${Date.now()}`,
      name: { ar, en },
    };
    setDraft((prev) => ({ ...prev, cities: [...prev.cities, created] }));
    setNewCityAr("");
    setNewCityEn("");
    setFormError(null);
  };

  const handleRemoveCity = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      cities: prev.cities.filter((c) => c.id !== id),
    }));
  };

  const handleSaveAccount = () => {
    if (newPassword && newPassword !== confirmPassword) {
      setFormError(
        pick(
          "كلمة المرور الجديدة وتأكيدها غير متطابقتين.",
          "New password and confirmation do not match.",
        ),
      );
      return;
    }

    const res = updateAdminCredentials({
      name: adminName,
      email: adminEmail,
      currentPassword: currentPassword || undefined,
      newPassword: newPassword || undefined,
    });

    if (!res.ok) {
      setFormError(
        res.error ??
          pick("تعذر تحديث بيانات الحساب.", "Unable to update account details."),
      );
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setFormError(null);
    showToast(
      pick(
        "تم تحديث بيانات الدخول لحساب المدير بنجاح.",
        "Admin account credentials updated successfully.",
      ),
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === "account") {
      handleSaveAccount();
      return;
    }
    if (
      !draft.brandName.ar.trim() ||
      !draft.brandName.en.trim() ||
      !draft.phone.trim() ||
      !draft.email.trim()
    ) {
      setActiveTab("brand");
      setFormError(
        pick(
          "يرجى التأكد من ملء اسم العلامة (عربي وإنجليزي) ورقم الهاتف والبريد الإلكتروني.",
          "Please fill in the brand name (Arabic & English), phone number, and email.",
        ),
      );
      return;
    }

    updateSiteSettings({
      ...draft,
      logo: draft.logo.trim() || "/images/logo.webp",
      brandName: {
        ar: draft.brandName.ar.trim(),
        en: draft.brandName.en.trim(),
      },
      phone: draft.phone.trim(),
      whatsapp: draft.whatsapp.trim(),
      email: draft.email.trim(),
      location: {
        ar: draft.location.ar.trim(),
        en: draft.location.en.trim(),
      },
      footerDescription: {
        ar: draft.footerDescription.ar.trim(),
        en: draft.footerDescription.en.trim(),
      },
    });
    setFormError(null);
    showToast(
      pick(
        "تم حفظ إعدادات الموقع ولوحة التحكم بنجاح.",
        "Site and dashboard settings saved successfully.",
      ),
    );
  };

  const handleReset = () => {
    resetSiteSettings();
    setDraft({
      logo: INITIAL_SITE_SETTINGS.logo,
      brandName: { ...INITIAL_SITE_SETTINGS.brandName },
      phone: INITIAL_SITE_SETTINGS.phone,
      whatsapp: INITIAL_SITE_SETTINGS.whatsapp,
      email: INITIAL_SITE_SETTINGS.email,
      location: { ...INITIAL_SITE_SETTINGS.location },
      footerDescription: { ...INITIAL_SITE_SETTINGS.footerDescription },
      workingHours: {
        weekdays: { ...INITIAL_SITE_SETTINGS.workingHours.weekdays },
        saturday: { ...INITIAL_SITE_SETTINGS.workingHours.saturday },
        sunday: { ...INITIAL_SITE_SETTINGS.workingHours.sunday },
      },
      cities: INITIAL_SITE_SETTINGS.cities.map((c) => ({
        id: c.id,
        name: { ...c.name },
      })),
      preferences: { ...INITIAL_SITE_SETTINGS.preferences },
    });
    setLogoError(false);
    setFormError(null);
    showToast(
      pick(
        "تمت استعادة الإعدادات الافتراضية بنجاح.",
        "Default settings restored successfully.",
      ),
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 lg:gap-8">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-emerald-500/35 bg-onyx-surface text-sm font-semibold text-onyx-text shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* ===== Header Banner ===== */}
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
              <Settings className="w-3.5 h-3.5" />
              {pick("إعدادات الموقع والنظام", "Site & System Settings")} ·{" "}
              {localizeUpdatedAt(siteSettings.updatedAt, isEn)}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("الإعدادات العامة", "General Settings")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "تحكم في بيانات العلامة التجارية، أرقام التواصل، ساعات العمل، مناطق التغطية، وتفضيلات لوحة التحكم والموقع.",
                "Configure brand identity, contact details, working hours, service areas, admin credentials, and dashboard preferences.",
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/40 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{pick("استعادة الافتراضي", "Reset Default")}</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{pick("حفظ الإعدادات", "Save Settings")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== Tabs Bar ===== */}
      <div className="inline-flex flex-wrap p-1.5 rounded-2xl border border-onyx-border bg-onyx-surface w-fit gap-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setFormError(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-onyx-primary text-onyx-primary-text shadow-md"
                  : "text-onyx-muted hover:text-onyx-text"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>
                {tab.key === "brand"
                  ? pick("العلامة والتواصل", "Brand & Contact")
                  : tab.key === "hours"
                    ? pick("ساعات العمل والمناطق", "Hours & Areas")
                    : tab.key === "account"
                      ? pick("حساب المدير وكلمة المرور", "Admin Account")
                      : pick("المظهر والتفضيلات", "Appearance & Preferences")}
              </span>
            </button>
          );
        })}
      </div>

      {formError && (
        <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-500 dark:text-rose-400">
          {formError}
        </div>
      )}

      {/* ===== TAB 1: Brand & Contact ===== */}
      {activeTab === "brand" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Logo + Brand Identity */}
          <section className="lg:col-span-5 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                {pick("هوية العلامة التجارية", "Brand Identity")}
              </h2>
              <p className="text-xs text-onyx-muted">
                {pick(
                  "الشعار واسم العلامة الظاهر في الشريط العلوي والفوتر",
                  "Logo and brand name shown in the header and footer",
                )}
              </p>
            </div>

            {/* Logo uploader */}
            <div className="flex items-center gap-4 rounded-2xl border border-onyx-border bg-onyx-bg/60 p-4">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated shrink-0">
                {!logoError && draft.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={draft.logo}
                    alt={pick("شعار أونيكس", "Onyx logo")}
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-onyx-muted">
                    <ImageIcon className="w-6 h-6 opacity-40" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{pick("تغيير الشعار", "Change Logo")}</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={draft.logo}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, logo: e.target.value }));
                    setLogoError(false);
                  }}
                  placeholder="/images/logo.webp"
                  className="w-full rounded-lg border border-onyx-border bg-onyx-bg px-2.5 py-1.5 text-xs text-onyx-text text-left outline-none focus:border-onyx-icon"
                />
              </div>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم العلامة (عربي)", "Brand Name (Arabic)")}
              </span>
              <input
                type="text"
                dir="rtl"
                value={draft.brandName.ar}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    brandName: { ...prev.brandName, ar: e.target.value },
                  }))
                }
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم العلامة (إنجليزي)", "Brand Name (English)")}
              </span>
              <input
                type="text"
                dir="ltr"
                value={draft.brandName.en}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    brandName: { ...prev.brandName, en: e.target.value },
                  }))
                }
                className={fieldClass}
              />
            </label>
          </section>

          {/* Contact Details + Footer Description */}
          <section className="lg:col-span-7 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                {pick("بيانات التواصل والفوتر", "Contact & Footer Details")}
              </h2>
              <p className="text-xs text-onyx-muted">
                {pick(
                  "الأرقام والبريد والموقع الظاهر للعملاء في صفحة التواصل وأسفل الموقع",
                  "Phone, email, and address shown to customers on the contact page and footer",
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                  <Phone className="w-3.5 h-3.5 text-onyx-icon" />
                  {pick("رقم الهاتف", "Phone")}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={draft.phone}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className={fieldClass}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                  <MessageCircle className="w-3.5 h-3.5 text-onyx-icon" />
                  {pick("واتساب", "WhatsApp")}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={draft.whatsapp}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, whatsapp: e.target.value }))
                  }
                  className={fieldClass}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                  <Mail className="w-3.5 h-3.5 text-onyx-icon" />
                  {pick("البريد الإلكتروني", "Email")}
                </span>
                <input
                  type="email"
                  dir="ltr"
                  value={draft.email}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className={fieldClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                  <MapPin className="w-3.5 h-3.5 text-onyx-icon" />
                  {pick("العنوان / الموقع (عربي)", "Location (Arabic)")}
                </span>
                <input
                  type="text"
                  dir="rtl"
                  value={draft.location.ar}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      location: { ...prev.location, ar: e.target.value },
                    }))
                  }
                  className={fieldClass}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  {pick("العنوان / الموقع (إنجليزي)", "Location (English)")}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={draft.location.en}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      location: { ...prev.location, en: e.target.value },
                    }))
                  }
                  className={fieldClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  {pick("وصف الفوتر (عربي)", "Footer Description (Arabic)")}
                </span>
                <textarea
                  rows={3}
                  dir="rtl"
                  value={draft.footerDescription.ar}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      footerDescription: {
                        ...prev.footerDescription,
                        ar: e.target.value,
                      },
                    }))
                  }
                  className={`${fieldClass} resize-none leading-relaxed`}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  {pick("وصف الفوتر (إنجليزي)", "Footer Description (English)")}
                </span>
                <textarea
                  rows={3}
                  dir="ltr"
                  value={draft.footerDescription.en}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      footerDescription: {
                        ...prev.footerDescription,
                        en: e.target.value,
                      },
                    }))
                  }
                  className={`${fieldClass} resize-none leading-relaxed`}
                />
              </label>
            </div>
          </section>
        </div>
      )}

      {/* ===== TAB 2: Working Hours & Covered Cities ===== */}
      {activeTab === "hours" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Working Hours */}
          <section className="lg:col-span-6 onyx-card rounded-3xl p-6 flex flex-col gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                {pick("ساعات العمل (عربي و English)", "Working Hours (AR & EN)")}
              </h2>
              <p className="text-xs text-onyx-muted">
                {pick(
                  "تظهر في صفحة التواصل والفوتر للعملاء",
                  "Displayed to customers on the contact page and footer",
                )}
              </p>
            </div>

            {(
              [
                { key: "weekdays", ar: "أيام الأسبوع", en: "Weekdays" },
                { key: "saturday", ar: "السبت", en: "Saturday" },
                { key: "sunday", ar: "الأحد", en: "Sunday" },
              ] as const
            ).map((row) => (
              <div
                key={row.key}
                className="rounded-2xl border border-onyx-border bg-onyx-bg/55 p-3.5 space-y-2.5"
              >
                <span className="text-xs font-bold text-onyx-icon">
                  {pick(row.ar, row.en)}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    dir="rtl"
                    value={draft.workingHours[row.key].ar}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        workingHours: {
                          ...prev.workingHours,
                          [row.key]: {
                            ...prev.workingHours[row.key],
                            ar: e.target.value,
                          },
                        },
                      }))
                    }
                    placeholder={pick("النص بالعربي", "Arabic text")}
                    className={fieldClass}
                  />
                  <input
                    type="text"
                    dir="ltr"
                    value={draft.workingHours[row.key].en}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        workingHours: {
                          ...prev.workingHours,
                          [row.key]: {
                            ...prev.workingHours[row.key],
                            en: e.target.value,
                          },
                        },
                      }))
                    }
                    placeholder="English text"
                    className={fieldClass}
                  />
                </div>
              </div>
            ))}
          </section>

          {/* Service Area Cities */}
          <section className="lg:col-span-6 onyx-card rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-1">
                <h2 className="text-base font-bold text-onyx-text">
                  {pick(
                    `مناطق التغطية (${draft.cities.length} مدن)`,
                    `Service Areas (${draft.cities.length} cities)`,
                  )}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "المدن التي تغطيها وحدات أونيكس المتنقلة",
                    "Cities covered by Onyx mobile detailing units",
                  )}
                </p>
              </div>
            </div>

            {/* Add City Row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                dir="rtl"
                value={newCityAr}
                onChange={(e) => setNewCityAr(e.target.value)}
                placeholder={pick("اسم المدينة بالعربي...", "City in Arabic...")}
                className={`${fieldClass} sm:col-span-5`}
              />
              <input
                type="text"
                dir="ltr"
                value={newCityEn}
                onChange={(e) => setNewCityEn(e.target.value)}
                placeholder="City in English..."
                className={`${fieldClass} sm:col-span-5`}
              />
              <button
                type="button"
                onClick={handleAddCity}
                className="sm:col-span-2 inline-flex items-center justify-center gap-1 h-[42px] px-3 rounded-xl text-xs font-semibold border border-onyx-icon/40 bg-onyx-icon/15 text-onyx-icon hover:bg-onyx-icon/25 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{pick("إضافة", "Add")}</span>
              </button>
            </div>

            {/* Cities List */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pe-1">
              {draft.cities.map((city) => (
                <li
                  key={city.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-onyx-border bg-onyx-bg/70 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-onyx-icon shrink-0" />
                    <div className="min-w-0">
                      <p
                        dir={isEn ? "ltr" : "rtl"}
                        className={`text-xs sm:text-sm font-bold text-onyx-text truncate ${
                          isRtl ? "text-right" : "text-left"
                        }`}
                      >
                        {city.name[locale]}
                      </p>
                      <p
                        dir={isEn ? "rtl" : "ltr"}
                        className={`text-[11px] text-onyx-muted truncate ${
                          isRtl ? "text-right" : "text-left"
                        }`}
                      >
                        {isEn ? city.name.ar : city.name.en}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveCity(city.id)}
                    aria-label={pick(`حذف ${city.name.ar}`, `Remove ${city.name.en}`)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-onyx-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* ===== TAB 3: Admin Account & Login Credentials ===== */}
      {activeTab === "account" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Basic Account Info (Name & Email) */}
          <section className="lg:col-span-6 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                {pick("بيانات حساب المدير", "Admin Account Details")}
              </h2>
              <p className="text-xs text-onyx-muted">
                {pick(
                  "الاسم والبريد الإلكتروني المستخدمين لتسجيل الدخول إلى لوحة التحكم",
                  "Name and email address used to sign in to the dashboard",
                )}
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <User className="w-3.5 h-3.5 text-onyx-icon" />
                {pick("الاسم (يمكن الدخول به)", "Name (usable for login)")}
              </span>
              <input
                type="text"
                value={adminName}
                onChange={(e) => {
                  setAdminName(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: مدير أونيكس", "e.g., Onyx Admin")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <Mail className="w-3.5 h-3.5 text-onyx-icon" />
                {pick(
                  "البريد الإلكتروني (يمكن الدخول به)",
                  "Email (usable for login)",
                )}
              </span>
              <input
                type="email"
                dir="ltr"
                value={adminEmail}
                onChange={(e) => {
                  setAdminEmail(e.target.value);
                  setFormError(null);
                }}
                placeholder="admin@onyxdetailing.com"
                className={`${fieldClass} text-left`}
              />
            </label>
          </section>

          {/* Change Password */}
          <section className="lg:col-span-6 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-1">
                <h2 className="text-base font-bold text-onyx-text">
                  {pick("تغيير كلمة المرور", "Change Password")}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "اترك الحقول فارغة إذا كنت لا تريد تغيير كلمة المرور حالياً",
                    "Leave blank if you do not want to change your password right now",
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPasswords((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-icon transition-colors cursor-pointer shrink-0"
              >
                {showPasswords ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>{pick("إخفاء", "Hide")}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>{pick("إظهار", "Show")}</span>
                  </>
                )}
              </button>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <Lock className="w-3.5 h-3.5 text-onyx-icon" />
                {pick("كلمة المرور الحالية", "Current Password")}
              </span>
              <input
                type={showPasswords ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick(
                  "أدخل كلمة المرور الحالية...",
                  "Enter current password...",
                )}
                className={fieldClass}
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  {pick("كلمة المرور الجديدة", "New Password")}
                </span>
                <input
                  type={showPasswords ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setFormError(null);
                  }}
                  placeholder={pick("6 أحرف على الأقل", "At least 6 characters")}
                  className={fieldClass}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  {pick("تأكيد كلمة المرور الجديدة", "Confirm New Password")}
                </span>
                <input
                  type={showPasswords ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setFormError(null);
                  }}
                  placeholder={pick("أعد كتابة كلمة المرور", "Re-enter password")}
                  className={fieldClass}
                />
              </label>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleSaveAccount}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{pick("حفظ بيانات الحساب", "Save Account Details")}</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ===== TAB 4: Appearance & Preferences ===== */}
      {activeTab === "preferences" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Theme & Language Switcher Card */}
          <section className="lg:col-span-5 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                {pick("مظهر ولغة لوحة التحكم", "Appearance & Language")}
              </h2>
              <p className="text-xs text-onyx-muted">
                {pick(
                  "اختر الوضع واللغة المفضلة لعرض لوحة التحكم فوراً",
                  "Choose your preferred dashboard theme and interface language",
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`rounded-2xl border p-4 flex flex-col items-center gap-2.5 transition-all cursor-pointer ${
                  theme === "dark"
                    ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25"
                    : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text"
                }`}
              >
                <Moon className="w-6 h-6" />
                <span className="text-sm font-bold">
                  {pick("الوضع الليلي", "Dark Mode")}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`rounded-2xl border p-4 flex flex-col items-center gap-2.5 transition-all cursor-pointer ${
                  theme === "light"
                    ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25"
                    : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text"
                }`}
              >
                <Sun className="w-6 h-6" />
                <span className="text-sm font-bold">
                  {pick("الوضع النهاري", "Light Mode")}
                </span>
              </button>
            </div>

            <div className="pt-3 border-t border-onyx-border space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-onyx-muted">
                <Languages className="w-4 h-4 text-onyx-icon" />
                {pick("لغة واجهة لوحة التحكم", "Dashboard Language")}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setLocale("ar")}
                  className={`rounded-xl border py-2.5 px-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    locale === "ar"
                      ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25"
                      : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text"
                  }`}
                >
                  العربية (RTL)
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`rounded-xl border py-2.5 px-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    locale === "en"
                      ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25"
                      : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text"
                  }`}
                >
                  English (LTR)
                </button>
              </div>
            </div>
          </section>

          {/* System Toggles */}
          <section className="lg:col-span-7 onyx-card rounded-3xl p-6 flex flex-col gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                {pick("تفضيلات التشغيل والموقع", "Operations & Site Preferences")}
              </h2>
              <p className="text-xs text-onyx-muted">
                {pick(
                  "خيارات التحكم السريع في الحجوزات والتقييمات والتنبيهات",
                  "Quick toggles for bookings, review moderation, and notifications",
                )}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {(
                [
                  {
                    key: "acceptBookings",
                    arTitle: "استقبال الحجوزات أونلاين",
                    enTitle: "Accept Online Bookings",
                    arDesc:
                      "السماح للعملاء بحجز المواعيد مباشرة من نموذج الحجز بالموقع",
                    enDesc:
                      "Allow customers to schedule appointments directly through the website booking form",
                    danger: false,
                  },
                  {
                    key: "requireReviewApproval",
                    arTitle: "مراجعة التقييمات قبل النشر",
                    enTitle: "Approve Reviews Before Publishing",
                    arDesc:
                      "تصل التقييمات الجديدة أولاً لصفحة (طلبات التقييمات) قبل عرضها بالموقع",
                    enDesc:
                      "Route new reviews to the Review Requests queue before publishing them live",
                    danger: false,
                  },
                  {
                    key: "smsAlerts",
                    arTitle: "إشعارات الرسائل النصية (SMS)",
                    enTitle: "SMS Notifications",
                    arDesc:
                      "إرسال تنبيهات تلقائية عند استلام حجز جديد أو تأكيد موعد",
                    enDesc:
                      "Send automatic alerts when a new booking is received or confirmed",
                    danger: false,
                  },
                  {
                    key: "maintenanceMode",
                    arTitle: "وضع الصيانة للموقع",
                    enTitle: "Site Maintenance Mode",
                    arDesc:
                      "إيقاف الموقع مؤقتاً للزوار مع إظهار رسالة صيانة",
                    enDesc:
                      "Temporarily pause public website access and show a maintenance message",
                    danger: true,
                  },
                ] as const
              ).map((item) => {
                const checked = draft.preferences[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex items-center justify-between gap-4 rounded-2xl border p-4 cursor-pointer transition-colors ${
                      item.danger && checked
                        ? "border-rose-500/40 bg-rose-500/10"
                        : "border-onyx-border bg-onyx-bg/60 hover:border-onyx-icon/35"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-onyx-text inline-flex items-center gap-1.5">
                        {item.danger && (
                          <ShieldAlert className="w-4 h-4 text-rose-500" />
                        )}
                        {pick(item.arTitle, item.enTitle)}
                      </p>
                      <p className="text-xs text-onyx-muted">
                        {pick(item.arDesc, item.enDesc)}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          preferences: {
                            ...prev.preferences,
                            [item.key]: e.target.checked,
                          },
                        }))
                      }
                      className="w-5 h-5 accent-cyan-400 cursor-pointer shrink-0"
                    />
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </form>
  );
}
