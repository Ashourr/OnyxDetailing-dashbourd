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
  Phone,
  Mail,
  MapPin,
  Plus,
  Trash2,
  Sun,
  Moon,
  Image as ImageIcon,
  KeyRound,
  User,
  Lock,
  Eye,
  EyeOff,
  Languages,
  Palette,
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

type SettingsTab = "brand" | "areas" | "account" | "appearance";

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2.5 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

const TABS: { key: SettingsTab; icon: typeof Building2 }[] = [
  { key: "brand", icon: Building2 },
  { key: "areas", icon: MapPin },
  { key: "account", icon: KeyRound },
  { key: "appearance", icon: Palette },
];

export default function SettingsManager() {
  const { siteSettings, updateSiteSettings, resetSiteSettings } =
    useDashboardContent();
  const { theme, setTheme } = useTheme();
  const { admin, updateAdminCredentials } = useAuth();
  const { locale, isEn, isRtl, setLocale, pick } = useLocale();

  const [activeTab, setActiveTab] = useState<SettingsTab>("brand");

  // Site settings draft
  const [draft, setDraft] = useState<Omit<SiteSettings, "updatedAt">>({
    logo: siteSettings.logo,
    brandName: { ...siteSettings.brandName },
    phone: siteSettings.phone,
    email: siteSettings.email,
    workingHours: {
      weekdays: { ...siteSettings.workingHours.weekdays },
      saturday: { ...siteSettings.workingHours.saturday },
      sunday: { ...siteSettings.workingHours.sunday },
    },
    cities: siteSettings.cities.map((c) => ({
      id: c.id,
      name: { ...c.name },
    })),
  });

  // Admin account credentials state
  const [adminName, setAdminName] = useState(admin.name);
  const [adminEmail, setAdminEmail] = useState(admin.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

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
          "يرجى إدخال اسم المنطقة بالعربية والإنجليزية معاً.",
          "Please enter the area name in both Arabic and English.",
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
    setFormError(null);
    showToast(
      pick(
        "تم تحديث بيانات حساب المدير وكلمة المرور بنجاح.",
        "Admin account & password updated successfully.",
      ),
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === "account") {
      handleSaveAccount();
      return;
    }
    if (activeTab === "appearance") {
      showToast(
        pick("تم حفظ المظهر ولغة لوحة التحكم.", "Theme and language saved."),
      );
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
          "يرجى ملء اسم العلامة التجارية (عربي وإنجليزي) ورقم الهاتف والبريد الإلكتروني لخدمة العملاء.",
          "Please fill in the brand name (Arabic & English), phone number, and customer service email.",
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
      email: draft.email.trim(),
    });
    setFormError(null);
    showToast(
      pick(
        "تم حفظ الإعدادات بنجاح.",
        "Settings saved successfully.",
      ),
    );
  };

  const handleReset = () => {
    resetSiteSettings();
    setDraft({
      logo: INITIAL_SITE_SETTINGS.logo,
      brandName: { ...INITIAL_SITE_SETTINGS.brandName },
      phone: INITIAL_SITE_SETTINGS.phone,
      email: INITIAL_SITE_SETTINGS.email,
      workingHours: {
        weekdays: { ...INITIAL_SITE_SETTINGS.workingHours.weekdays },
        saturday: { ...INITIAL_SITE_SETTINGS.workingHours.saturday },
        sunday: { ...INITIAL_SITE_SETTINGS.workingHours.sunday },
      },
      cities: INITIAL_SITE_SETTINGS.cities.map((c) => ({
        id: c.id,
        name: { ...c.name },
      })),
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

  const getTabLabel = (key: SettingsTab) => {
    switch (key) {
      case "brand":
        return pick("العلامة والتواصل", "Brand & Contact");
      case "areas":
        return pick("المناطق", "Service Areas");
      case "account":
        return pick("حساب المدير وكلمة المرور", "Admin Account");
      case "appearance":
        return pick("المظهر واللغة", "Appearance & Language");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 lg:gap-7">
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
              {pick("الإعدادات", "Settings")} ·{" "}
              {localizeUpdatedAt(siteSettings.updatedAt, isEn)}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("الإعدادات العامة", "General Settings")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "تحكم في هوية العلامة التجارية، التواصل وساعات العمل، المناطق، حساب المدير، والمظهر ولغة لوحة التحكم.",
                "Manage brand identity, contact & working hours, service areas, admin account, and dashboard appearance.",
              )}
            </p>
          </div>

          {activeTab !== "appearance" && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {activeTab !== "account" && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/40 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{pick("استعادة الافتراضي", "Reset Default")}</span>
                </button>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>
                  {activeTab === "account"
                    ? pick("حفظ بيانات الحساب", "Save Account")
                    : pick("حفظ الإعدادات", "Save Settings")}
                </span>
              </button>
            </div>
          )}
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
              <span>{getTabLabel(tab.key)}</span>
            </button>
          );
        })}
      </div>

      {formError && (
        <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-500 dark:text-rose-400">
          {formError}
        </div>
      )}

      {/* ===== TAB 1: Brand Identity + Contact & Working Hours ===== */}
      {activeTab === "brand" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Brand Identity */}
          <section className="lg:col-span-5 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 pb-4 border-b border-onyx-border/80">
              <span className="w-10 h-10 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-onyx-text">
                  {pick("هوية العلامة التجارية", "Brand Identity")}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "صورة اللوجو واسم العلامة بالعربي والإنجليزي",
                    "Logo image and bilingual brand name",
                  )}
                </p>
              </div>
            </div>

            {/* Logo Upload & Preview */}
            <div className="flex items-center gap-4 rounded-2xl border border-onyx-border bg-onyx-bg/60 p-4">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-onyx-icon/30 bg-onyx-elevated shrink-0 shadow-sm">
                {!logoError && draft.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={draft.logo}
                    alt={pick("صورة اللوجو", "Brand logo")}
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
                <p className="text-xs font-semibold text-onyx-muted">
                  {pick("صورة اللوجو", "Logo Image")}
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{pick("رفع صورة اللوجو", "Upload Logo")}</span>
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

            <div className="flex flex-col gap-4 mt-auto">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  {pick("الاسم (عربي)", "Brand Name (Arabic)")}
                </span>
                <input
                  type="text"
                  dir="rtl"
                  value={draft.brandName.ar}
                  onChange={(e) => {
                    setDraft((prev) => ({
                      ...prev,
                      brandName: { ...prev.brandName, ar: e.target.value },
                    }));
                    setFormError(null);
                  }}
                  placeholder={pick("مثال: أونيكس ديتيلينج", "Arabic brand name...")}
                  className={fieldClass}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-onyx-muted">
                  {pick("الاسم (إنجليزي)", "Brand Name (English)")}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={draft.brandName.en}
                  onChange={(e) => {
                    setDraft((prev) => ({
                      ...prev,
                      brandName: { ...prev.brandName, en: e.target.value },
                    }));
                    setFormError(null);
                  }}
                  placeholder="Onyx Detailing"
                  className={fieldClass}
                />
              </label>
            </div>
          </section>

          {/* Contact & Working Hours */}
          <section className="lg:col-span-7 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 pb-4 border-b border-onyx-border/80">
              <span className="w-10 h-10 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-onyx-text">
                  {pick("التواصل وساعات العمل", "Contact & Working Hours")}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "رقم الهاتف، البريد الإلكتروني لخدمة العملاء، وساعات العمل",
                    "Phone number, customer service email, and working hours",
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                  <Phone className="w-3.5 h-3.5 text-onyx-icon" />
                  {pick("رقم الهاتف", "Phone Number")}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={draft.phone}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, phone: e.target.value }));
                    setFormError(null);
                  }}
                  placeholder="(555) 013-2460"
                  className={`${fieldClass} text-left`}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                  <Mail className="w-3.5 h-3.5 text-onyx-icon" />
                  {pick(
                    "البريد الإلكتروني لخدمة العملاء",
                    "Customer Service Email",
                  )}
                </span>
                <input
                  type="email"
                  dir="ltr"
                  value={draft.email}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, email: e.target.value }));
                    setFormError(null);
                  }}
                  placeholder="hello@onyxdetailing.com"
                  className={`${fieldClass} text-left`}
                />
              </label>
            </div>

            {/* Working Hours */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-onyx-muted">
                <Clock className="w-3.5 h-3.5 text-onyx-icon" />
                <span>{pick("ساعات العمل", "Working Hours")}</span>
              </div>

              <div className="flex flex-col gap-2.5">
                {(
                  [
                    { key: "weekdays", ar: "أيام الأسبوع", en: "Weekdays" },
                    { key: "saturday", ar: "السبت", en: "Saturday" },
                    { key: "sunday", ar: "الأحد", en: "Sunday" },
                  ] as const
                ).map((row) => (
                  <div
                    key={row.key}
                    className="rounded-2xl border border-onyx-border bg-onyx-bg/55 p-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                  >
                    <span className="sm:col-span-3 text-xs font-bold text-onyx-icon">
                      {pick(row.ar, row.en)}
                    </span>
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
                      placeholder={pick("بالعربي...", "Arabic...")}
                      className={`${fieldClass} sm:col-span-4 py-2 text-xs`}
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
                      placeholder="English..."
                      className={`${fieldClass} sm:col-span-5 py-2 text-xs text-left`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ===== TAB 2: Service Areas ===== */}
      {activeTab === "areas" && (
        <section className="onyx-card rounded-3xl p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-onyx-border/80">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-onyx-text">
                  {pick("المناطق", "Service Areas")}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "المدن والمناطق التي تغطيها خدمات أونيكس المتنقلة",
                    "Cities and areas covered by Onyx mobile detailing units",
                  )}
                </p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-bold border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon tabular-nums">
              {draft.cities.length} {pick("مناطق", "areas")}
            </span>
          </div>

          {/* Add Area Input Row */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              dir="rtl"
              value={newCityAr}
              onChange={(e) => {
                setNewCityAr(e.target.value);
                setFormError(null);
              }}
              placeholder={pick("اسم المنطقة بالعربي...", "Area name in Arabic...")}
              className={`${fieldClass} sm:col-span-5`}
            />
            <input
              type="text"
              dir="ltr"
              value={newCityEn}
              onChange={(e) => {
                setNewCityEn(e.target.value);
                setFormError(null);
              }}
              placeholder={pick("اسم المنطقة بالإنجليزي...", "Area name in English...")}
              className={`${fieldClass} sm:col-span-5 text-left`}
            />
            <button
              type="button"
              onClick={handleAddCity}
              className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-icon/40 bg-onyx-icon/15 text-onyx-icon hover:bg-onyx-icon/25 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة منطقة", "Add Area")}</span>
            </button>
          </div>

          {/* Covered Areas Grid */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {draft.cities.map((city) => (
              <li
                key={city.id}
                className="flex items-center justify-between gap-2.5 rounded-2xl border border-onyx-border bg-onyx-bg/70 px-3.5 py-2.5 hover:border-onyx-icon/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-onyx-icon/10 border border-onyx-icon/25 text-onyx-icon flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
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
                  title={pick("حذف", "Remove")}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-onyx-muted hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ===== TAB 3: Admin Account & Password ===== */}
      {activeTab === "account" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Admin Account Details */}
          <section className="lg:col-span-6 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 pb-4 border-b border-onyx-border/80">
              <span className="w-10 h-10 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-onyx-text">
                  {pick("بيانات حساب المدير", "Admin Account Details")}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "الاسم والبريد الإلكتروني المستخدمين لتسجيل الدخول",
                    "Name and email address used to sign in",
                  )}
                </p>
              </div>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <User className="w-3.5 h-3.5 text-onyx-icon" />
                {pick("الاسم", "Name")}
              </span>
              <input
                type="text"
                value={adminName}
                onChange={(e) => {
                  setAdminName(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: مدير أونيكس", "e.g. Onyx Admin")}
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
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-onyx-border/80">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-onyx-text">
                    {pick("تغيير كلمة المرور", "Change Password")}
                  </h2>
                  <p className="text-xs text-onyx-muted">
                    {pick(
                      "اترك الحقول فارغة للاحتفاظ بكلمة المرور الحالية",
                      "Leave blank to keep your current password",
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPasswords((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-icon transition-colors cursor-pointer shrink-0"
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
                placeholder={pick("أدخل كلمة المرور الحالية...", "Enter current password...")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <KeyRound className="w-3.5 h-3.5 text-onyx-icon" />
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

            <div className="mt-auto pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleSaveAccount}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{pick("حفظ بيانات الحساب", "Save Account Details")}</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ===== TAB 4: Appearance & Dashboard Language ===== */}
      {activeTab === "appearance" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Theme Mode Card */}
          <section className="lg:col-span-6 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 pb-4 border-b border-onyx-border/80">
              <span className="w-10 h-10 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <Palette className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-onyx-text">
                  {pick("مظهر لوحة التحكم", "Dashboard Theme")}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "اختر الوضع الليلي أو النهاري للتطبيق فوراً",
                    "Switch between dark and light mode immediately",
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`rounded-2xl border p-5 flex flex-col items-center gap-3 transition-all cursor-pointer ${
                  theme === "dark"
                    ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25 shadow-sm"
                    : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/35"
                }`}
              >
                <span className="w-12 h-12 rounded-2xl bg-slate-950 border border-white/10 text-cyan-300 flex items-center justify-center">
                  <Moon className="w-6 h-6" />
                </span>
                <span className="text-sm font-bold">
                  {pick("الوضع الليلي", "Dark Mode")}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`rounded-2xl border p-5 flex flex-col items-center gap-3 transition-all cursor-pointer ${
                  theme === "light"
                    ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25 shadow-sm"
                    : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/35"
                }`}
              >
                <span className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-amber-500 flex items-center justify-center shadow-xs">
                  <Sun className="w-6 h-6" />
                </span>
                <span className="text-sm font-bold">
                  {pick("الوضع النهاري", "Light Mode")}
                </span>
              </button>
            </div>
          </section>

          {/* Language Card */}
          <section className="lg:col-span-6 onyx-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 pb-4 border-b border-onyx-border/80">
              <span className="w-10 h-10 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <Languages className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-onyx-text">
                  {pick("لغة لوحة التحكم", "Dashboard Language")}
                </h2>
                <p className="text-xs text-onyx-muted">
                  {pick(
                    "اختر لغة واتجاه واجهة لوحة التحكم",
                    "Choose the interface language and layout direction",
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setLocale("ar")}
                className={`rounded-2xl border p-5 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  locale === "ar"
                    ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25 shadow-sm"
                    : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/35"
                }`}
              >
                <span className="text-lg font-extrabold">العربية</span>
                <span className="text-xs opacity-80">RTL</span>
              </button>

              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-2xl border p-5 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  locale === "en"
                    ? "border-onyx-icon bg-onyx-icon/15 text-onyx-icon ring-2 ring-onyx-icon/25 shadow-sm"
                    : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/35"
                }`}
              >
                <span className="text-lg font-extrabold">English</span>
                <span className="text-xs opacity-80">LTR</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </form>
  );
}
