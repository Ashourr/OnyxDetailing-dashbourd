import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cairo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { DashboardContentProvider } from "@/components/providers/DashboardContentProvider";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "لوحة التحكم | Onyx Detailing",
    template: "%s | Onyx Dashboard",
  },
  description:
    "لوحة تحكم أونيكس لإدارة الحجوزات والخدمات والإحصائيات اليومية لتلميع السيارات المتنقل.",
  icons: {
    icon: [{ url: "/images/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080A0D" },
    { media: "(prefers-color-scheme: light)", color: "#F5F7FA" },
  ],
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('onyx-dashboard-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    var savedLocale = localStorage.getItem('onyx-dashboard-locale');
    var locale = (savedLocale === 'en' || savedLocale === 'ar') ? savedLocale : 'ar';
    document.documentElement.setAttribute('lang', locale);
    document.documentElement.setAttribute('dir', locale === 'en' ? 'ltr' : 'rtl');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-theme="dark"
      suppressHydrationWarning
      className={cairo.variable}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-onyx-bg text-onyx-text antialiased"
      >
        <Script id="onyx-dashboard-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <ThemeProvider>
          <LocaleProvider>
            <AuthProvider>
              <DashboardContentProvider>{children}</DashboardContentProvider>
            </AuthProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
