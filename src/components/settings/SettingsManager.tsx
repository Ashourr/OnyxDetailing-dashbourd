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
} from "lucide-react";
import { useDashboardContent } from "@/components/providers/DashboardContentProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useAuth } from "@/components/providers/AuthProvider";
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
      setFormError("يرجى إدخال اسم المدينة بالعربية والإنجليزية معاً.");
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
      setFormError("كلمة المرور الجديدة وتأكيدها غير متطابقتين.");
      return;
    }

    const res = updateAdminCredentials({
      name: adminName,
      email: adminEmail,
      currentPassword: currentPassword || undefined,
      newPassword: newPassword || undefined,
    });

    if (!res.ok) {
      setFormError(res.error ?? "تعذر تحديث بيانات الحساب.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setFormError(null);
    showToast("تم تحديث بيانات الدخول لحساب المدير بنجاح.");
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
        "يرجى التأكد من ملء اسم العلامة (عربي وإنجليزي) ورقم الهاتف والبريد الإلكتروني.",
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
    showToast("تم حفظ إعدادات الموقع ولوحة التحكم بنجاح.");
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
    showToast("تمت استعادة الإعدادات الافتراضية بنجاح.");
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
              إعدادات الموقع والنظام · {siteSettings.updatedAt}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              الإعدادات العامة
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              تحكم في بيانات العلامة التجارية، أرقام التواصل، ساعات العمل، مناطق
              التغطية، وتفضيلات لوحة التحكم والموقع.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/40 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>استعادة الافتراضي</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>حفظ الإعدادات</span>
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
              <span>{tab.label}</span>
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
                هوية العلامة التجارية
              </h2>
              <p className="text-xs text-onyx-muted">
                الشعار واسم العلامة الظاهر في الشريط العلوي والفوتر
              </p>
            </div>

            {/* Logo uploader */}
            <div className="flex items-center gap-4 rounded-2xl border border-onyx-border bg-onyx-bg/60 p-4">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated shrink-0">
                {!logoError && draft.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={draft.logo}
                    alt="شعار أونيكس"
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
                  <span>تغيير الشعار</span>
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
                اسم العلامة (عربي)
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
                Brand Name (English)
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
                بيانات التواصل والفوتر
              </h2>
              <p className="text-xs text-onyx-muted">
                الأرقام والبريد والموقع الظاهر للعملاء في صفحة التواصل وأسفل
                الموقع
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                  <Phone className="w-3.5 h-3.5 text-onyx-icon" />
                  رقم الهاتف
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
                  واتساب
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
                  البريد الإلكتروني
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
                  العنوان / الموقع (عربي)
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
                  Location (English)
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
                  وصف الفوتر (عربي)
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
                  Footer Description (English)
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
                ساعات العمل (عربي و English)
              </h2>
              <p className="text-xs text-onyx-muted">
                تظهر في صفحة التواصل والفوتر للعملاء
              </p>
            </div>

            {(
              [
                { key: "weekdays", label: "أيام الأسبوع" },
                { key: "saturday", label: "السبت" },
                { key: "sunday", label: "الأحد" },
              ] as const
            ).map((row) => (
              <div
                key={row.key}
                className="rounded-2xl border border-onyx-border bg-onyx-bg/55 p-3.5 space-y-2.5"
              >
                <span className="text-xs font-bold text-onyx-icon">
                  {row.label}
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
                    placeholder="النص بالعربي"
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
                  مناطق التغطية ({draft.cities.length} مدن)
                </h2>
                <p className="text-xs text-onyx-muted">
                  المدن التي تغطيها وحدات أونيكس المتنقلة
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
                placeholder="اسم المدينة بالعربي..."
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
                <span>إضافة</span>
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
                      <p className="text-xs sm:text-sm font-bold text-onyx-text truncate">
                        {city.name.ar}
                      </p>
                      <p
                        dir="ltr"
                        className="text-[11px] text-onyx-muted truncate text-left"
                      >
                        {city.name.en}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveCity(city.id)}
                    aria-label={`حذف ${city.name.ar}`}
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
                بيانات حساب المدير
              </h2>
              <p className="text-xs text-onyx-muted">
                الاسم والبريد الإلكتروني المستخدمين لتسجيل الدخول إلى لوحة التحكم
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <User className="w-3.5 h-3.5 text-onyx-icon" />
                الاسم (يمكن الدخول به)
              </span>
              <input
                type="text"
                value={adminName}
                onChange={(e) => {
                  setAdminName(e.target.value);
                  setFormError(null);
                }}
                placeholder="مثال: مدير أونيكس"
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <Mail className="w-3.5 h-3.5 text-onyx-icon" />
                البريد الإلكتروني (يمكن الدخول به)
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
                  تغيير كلمة المرور
                </h2>
                <p className="text-xs text-onyx-muted">
                  اترك الحقول فارغة إذا كنت لا تريد تغيير كلمة المرور حالياً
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
                    <span>إخفاء</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>إظهار</span>
                  </>
                )}
              </button>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <Lock className="w-3.5 h-3.5 text-onyx-icon" />
                كلمة المرور الحالية
              </span>
              <input
                type={showPasswords ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  setFormError(null);
                }}
                placeholder="أدخل كلمة المرور الحالية..."
                className={fieldClass}
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  كلمة المرور الجديدة
                </span>
                <input
                  type={showPasswords ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="6 أحرف على الأقل"
                  className={fieldClass}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  تأكيد كلمة المرور الجديدة
                </span>
                <input
                  type={showPasswords ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="أعد كتابة كلمة المرور"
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
                <span>حفظ بيانات الحساب</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ===== TAB 4: Appearance & Preferences ===== */}
      {activeTab === "preferences" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Theme Switcher Card */}
          <section className="lg:col-span-5 onyx-card rounded-3xl p-6 flex flex-col gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                مظهر لوحة التحكم
              </h2>
              <p className="text-xs text-onyx-muted">
                اختر الوضع المفضل لعرض لوحة التحكم فوراً
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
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
                <span className="text-sm font-bold">الوضع الليلي</span>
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
                <span className="text-sm font-bold">الوضع النهاري</span>
              </button>
            </div>
          </section>

          {/* System Toggles */}
          <section className="lg:col-span-7 onyx-card rounded-3xl p-6 flex flex-col gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-onyx-text">
                تفضيلات التشغيل والموقع
              </h2>
              <p className="text-xs text-onyx-muted">
                خيارات التحكم السريع في الحجوزات والتقييمات والتنبيهات
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {(
                [
                  {
                    key: "acceptBookings",
                    title: "استقبال الحجوزات أونلاين",
                    desc: "السماح للعملاء بحجز المواعيد مباشرة من نموذج الحجز بالموقع",
                    danger: false,
                  },
                  {
                    key: "requireReviewApproval",
                    title: "مراجعة التقييمات قبل النشر",
                    desc: "تصل التقييمات الجديدة أولاً لصفحة (طلبات التقييمات) قبل عرضها بالموقع",
                    danger: false,
                  },
                  {
                    key: "smsAlerts",
                    title: "إشعارات الرسائل النصية (SMS)",
                    desc: "إرسال تنبيهات تلقائية عند استلام حجز جديد أو تأكيد موعد",
                    danger: false,
                  },
                  {
                    key: "maintenanceMode",
                    title: "وضع الصيانة للموقع",
                    desc: "إيقاف الموقع مؤقتاً للزوار مع إظهار رسالة صيانة",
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
                        {item.title}
                      </p>
                      <p className="text-xs text-onyx-muted">{item.desc}</p>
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
