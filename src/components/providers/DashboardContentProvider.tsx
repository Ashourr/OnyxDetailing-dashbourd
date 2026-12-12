"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { INITIAL_HOME_HERO, type HomeHeroContent } from "@/data/home";
import { INITIAL_SERVICES, type ServiceItem } from "@/data/services";
import {
  INITIAL_TRUST_TICKER,
  type TrustTickerItem,
} from "@/data/trust-ticker";
import { INITIAL_GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import {
  INITIAL_PRICING_PACKAGES,
  INITIAL_PRICING_ADDONS,
  type PricingPackageItem,
  type PricingAddonItem,
} from "@/data/pricing";
import { INITIAL_ABOUT_CONTENT, type AboutContent } from "@/data/about";
import { INITIAL_PROCESS_STEPS, type ProcessStepItem } from "@/data/process";
import { INITIAL_QUESTIONS, type QuestionItem } from "@/data/questions";
import { INITIAL_BLOG_POSTS, type BlogPostItem } from "@/data/blog";
import { INITIAL_REVIEWS, type ReviewItem } from "@/data/reviews";
import { INITIAL_SITE_SETTINGS, type SiteSettings } from "@/data/settings";
import {
  INITIAL_BOOKINGS,
  type BookingRecord,
  type BookingStatus,
} from "@/data/dashboard";

export type ServiceInput = Omit<ServiceItem, "id">;
export type TrustTickerInput = Omit<TrustTickerItem, "id">;
export type GalleryInput = Omit<GalleryItem, "id">;
export type PricingPackageInput = Omit<PricingPackageItem, "id">;
export type PricingAddonInput = Omit<PricingAddonItem, "id">;
export type AboutInput = Pick<
  AboutContent,
  "image" | "title" | "description" | "features"
>;
export type ProcessStepInput = Omit<ProcessStepItem, "id">;
export type QuestionInput = Omit<QuestionItem, "id">;
export type BlogPostInput = Omit<BlogPostItem, "id">;
export type ReviewInput = Omit<ReviewItem, "id" | "date">;
export type SiteSettingsInput = Omit<SiteSettings, "updatedAt">;
export type BookingInput = Omit<BookingRecord, "id">;

interface DashboardContentContextValue {
  homeHero: HomeHeroContent;
  updateHomeHero: (
    next: Pick<HomeHeroContent, "image" | "title" | "description">,
  ) => void;
  resetHomeHero: () => void;
  aboutContent: AboutContent;
  updateAboutContent: (next: AboutInput) => void;
  resetAboutContent: () => void;
  services: ServiceItem[];
  addService: (input: ServiceInput) => ServiceItem;
  updateService: (id: string, input: ServiceInput) => void;
  deleteService: (id: string) => void;
  trustTickerItems: TrustTickerItem[];
  addTrustTickerItem: (input: TrustTickerInput) => TrustTickerItem;
  updateTrustTickerItem: (id: string, input: TrustTickerInput) => void;
  deleteTrustTickerItem: (id: string) => void;
  galleryItems: GalleryItem[];
  addGalleryItem: (input: GalleryInput) => GalleryItem;
  updateGalleryItem: (id: string, input: GalleryInput) => void;
  deleteGalleryItem: (id: string) => void;
  pricingPackages: PricingPackageItem[];
  addPricingPackage: (input: PricingPackageInput) => PricingPackageItem;
  updatePricingPackage: (id: string, input: PricingPackageInput) => void;
  deletePricingPackage: (id: string) => void;
  pricingAddons: PricingAddonItem[];
  addPricingAddon: (input: PricingAddonInput) => PricingAddonItem;
  updatePricingAddon: (id: string, input: PricingAddonInput) => void;
  deletePricingAddon: (id: string) => void;
  processSteps: ProcessStepItem[];
  addProcessStep: (input: ProcessStepInput) => ProcessStepItem;
  updateProcessStep: (id: string, input: ProcessStepInput) => void;
  deleteProcessStep: (id: string) => void;
  questions: QuestionItem[];
  addQuestion: (input: QuestionInput) => QuestionItem;
  updateQuestion: (id: string, input: QuestionInput) => void;
  deleteQuestion: (id: string) => void;
  blogPosts: BlogPostItem[];
  addBlogPost: (input: BlogPostInput) => BlogPostItem;
  updateBlogPost: (id: string, input: BlogPostInput) => void;
  deleteBlogPost: (id: string) => void;
  reviews: ReviewItem[];
  addReview: (input: ReviewInput) => ReviewItem;
  approveReview: (id: string) => void;
  unapproveReview: (id: string) => void;
  deleteReview: (id: string) => void;
  siteSettings: SiteSettings;
  updateSiteSettings: (next: SiteSettingsInput) => void;
  resetSiteSettings: () => void;
  bookings: BookingRecord[];
  addBooking: (input: BookingRecord) => void;
  updateBooking: (id: string, input: BookingInput) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  deleteBooking: (id: string) => void;
}

const DashboardContentContext =
  createContext<DashboardContentContextValue | null>(null);

export function DashboardContentProvider({
  children,
}: {
  children: ReactNode;
}) {
  // Stored in memory arrays for now — ready to be connected to backend API endpoints
  const [homeHero, setHomeHero] = useState<HomeHeroContent>(INITIAL_HOME_HERO);
  const [aboutContent, setAboutContent] = useState<AboutContent>(
    INITIAL_ABOUT_CONTENT,
  );
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [trustTickerItems, setTrustTickerItems] = useState<TrustTickerItem[]>(
    INITIAL_TRUST_TICKER,
  );
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(
    INITIAL_GALLERY_ITEMS,
  );
  const [pricingPackages, setPricingPackages] = useState<PricingPackageItem[]>(
    INITIAL_PRICING_PACKAGES,
  );
  const [pricingAddons, setPricingAddons] = useState<PricingAddonItem[]>(
    INITIAL_PRICING_ADDONS,
  );
  const [processSteps, setProcessSteps] = useState<ProcessStepItem[]>(
    INITIAL_PROCESS_STEPS,
  );
  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>(INITIAL_BLOG_POSTS);
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(
    INITIAL_SITE_SETTINGS,
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);

  const updateHomeHero = useCallback(
    (next: Pick<HomeHeroContent, "image" | "title" | "description">) => {
      const nowLabel = new Intl.DateTimeFormat("ar-EG", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());

      setHomeHero((prev) => ({
        ...prev,
        ...next,
        updatedAt: `تم التحديث ${nowLabel}`,
      }));
    },
    [],
  );

  const resetHomeHero = useCallback(() => {
    setHomeHero(INITIAL_HOME_HERO);
  }, []);

  const updateAboutContent = useCallback((next: AboutInput) => {
    const nowLabel = new Intl.DateTimeFormat("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    setAboutContent((prev) => ({
      ...prev,
      ...next,
      updatedAt: `تم التحديث ${nowLabel}`,
    }));
  }, []);

  const resetAboutContent = useCallback(() => {
    setAboutContent(INITIAL_ABOUT_CONTENT);
  }, []);

  const addService = useCallback((input: ServiceInput): ServiceItem => {
    const created: ServiceItem = {
      ...input,
      id: `srv-${Date.now()}`,
    };
    setServices((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateService = useCallback((id: string, input: ServiceInput) => {
    setServices((prev) =>
      prev.map((item) => (item.id === id ? { ...input, id } : item)),
    );
  }, []);

  const deleteService = useCallback((id: string) => {
    setServices((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addTrustTickerItem = useCallback(
    (input: TrustTickerInput): TrustTickerItem => {
      const created: TrustTickerItem = {
        ...input,
        id: `trust-${Date.now()}`,
      };
      setTrustTickerItems((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateTrustTickerItem = useCallback(
    (id: string, input: TrustTickerInput) => {
      setTrustTickerItems((prev) =>
        prev.map((item) => (item.id === id ? { ...input, id } : item)),
      );
    },
    [],
  );

  const deleteTrustTickerItem = useCallback((id: string) => {
    setTrustTickerItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addGalleryItem = useCallback((input: GalleryInput): GalleryItem => {
    const created: GalleryItem = {
      ...input,
      id: `gal-${Date.now()}`,
    };
    setGalleryItems((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateGalleryItem = useCallback((id: string, input: GalleryInput) => {
    setGalleryItems((prev) =>
      prev.map((item) => (item.id === id ? { ...input, id } : item)),
    );
  }, []);

  const deleteGalleryItem = useCallback((id: string) => {
    setGalleryItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addPricingPackage = useCallback(
    (input: PricingPackageInput): PricingPackageItem => {
      const created: PricingPackageItem = {
        ...input,
        id: `pkg-${Date.now()}`,
      };
      setPricingPackages((prev) => [...prev, created]);
      return created;
    },
    [],
  );

  const updatePricingPackage = useCallback(
    (id: string, input: PricingPackageInput) => {
      setPricingPackages((prev) =>
        prev.map((item) => (item.id === id ? { ...input, id } : item)),
      );
    },
    [],
  );

  const deletePricingPackage = useCallback((id: string) => {
    setPricingPackages((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addPricingAddon = useCallback(
    (input: PricingAddonInput): PricingAddonItem => {
      const created: PricingAddonItem = {
        ...input,
        id: `addon-${Date.now()}`,
      };
      setPricingAddons((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updatePricingAddon = useCallback(
    (id: string, input: PricingAddonInput) => {
      setPricingAddons((prev) =>
        prev.map((item) => (item.id === id ? { ...input, id } : item)),
      );
    },
    [],
  );

  const deletePricingAddon = useCallback((id: string) => {
    setPricingAddons((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addProcessStep = useCallback(
    (input: ProcessStepInput): ProcessStepItem => {
      const created: ProcessStepItem = { ...input, id: `step-${Date.now()}` };
      setProcessSteps((prev) => [...prev, created]);
      return created;
    },
    [],
  );

  const updateProcessStep = useCallback(
    (id: string, input: ProcessStepInput) => {
      setProcessSteps((prev) =>
        prev.map((item) => (item.id === id ? { ...input, id } : item)),
      );
    },
    [],
  );

  const deleteProcessStep = useCallback((id: string) => {
    setProcessSteps((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addQuestion = useCallback((input: QuestionInput): QuestionItem => {
    const created: QuestionItem = { ...input, id: `faq-${Date.now()}` };
    setQuestions((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateQuestion = useCallback((id: string, input: QuestionInput) => {
    setQuestions((prev) =>
      prev.map((item) => (item.id === id ? { ...input, id } : item)),
    );
  }, []);

  const deleteQuestion = useCallback((id: string) => {
    setQuestions((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addBlogPost = useCallback((input: BlogPostInput): BlogPostItem => {
    const created: BlogPostItem = { ...input, id: `blog-${Date.now()}` };
    setBlogPosts((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateBlogPost = useCallback((id: string, input: BlogPostInput) => {
    setBlogPosts((prev) =>
      prev.map((item) => (item.id === id ? { ...input, id } : item)),
    );
  }, []);

  const deleteBlogPost = useCallback((id: string) => {
    setBlogPosts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addReview = useCallback((input: ReviewInput): ReviewItem => {
    const created: ReviewItem = {
      ...input,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [created, ...prev]);
    return created;
  }, []);

  const approveReview = useCallback((id: string) => {
    setReviews((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "approved" } : item,
      ),
    );
  }, []);

  const unapproveReview = useCallback((id: string) => {
    setReviews((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "pending" } : item,
      ),
    );
  }, []);

  const deleteReview = useCallback((id: string) => {
    setReviews((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateSiteSettings = useCallback((next: SiteSettingsInput) => {
    const nowLabel = new Intl.DateTimeFormat("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    setSiteSettings({
      ...next,
      updatedAt: `تم التحديث ${nowLabel}`,
    });
  }, []);

  const resetSiteSettings = useCallback(() => {
    setSiteSettings(INITIAL_SITE_SETTINGS);
  }, []);

  const addBooking = useCallback((input: BookingRecord) => {
    setBookings((prev) => [input, ...prev]);
  }, []);

  const updateBooking = useCallback((id: string, input: BookingInput) => {
    setBookings((prev) =>
      prev.map((item) => (item.id === id ? { ...input, id } : item)),
    );
  }, []);

  const updateBookingStatus = useCallback(
    (id: string, status: BookingStatus) => {
      setBookings((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item)),
      );
    },
    [],
  );

  const deleteBooking = useCallback((id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <DashboardContentContext.Provider
      value={{
        homeHero,
        updateHomeHero,
        resetHomeHero,
        aboutContent,
        updateAboutContent,
        resetAboutContent,
        services,
        addService,
        updateService,
        deleteService,
        trustTickerItems,
        addTrustTickerItem,
        updateTrustTickerItem,
        deleteTrustTickerItem,
        galleryItems,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        pricingPackages,
        addPricingPackage,
        updatePricingPackage,
        deletePricingPackage,
        pricingAddons,
        addPricingAddon,
        updatePricingAddon,
        deletePricingAddon,
        processSteps,
        addProcessStep,
        updateProcessStep,
        deleteProcessStep,
        questions,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        blogPosts,
        addBlogPost,
        updateBlogPost,
        deleteBlogPost,
        reviews,
        addReview,
        approveReview,
        unapproveReview,
        deleteReview,
        siteSettings,
        updateSiteSettings,
        resetSiteSettings,
        bookings,
        addBooking,
        updateBooking,
        updateBookingStatus,
        deleteBooking,
      }}
    >
      {children}
    </DashboardContentContext.Provider>
  );
}

export function useDashboardContent() {
  const ctx = useContext(DashboardContentContext);
  if (!ctx) {
    throw new Error(
      "useDashboardContent must be used inside DashboardContentProvider",
    );
  }
  return ctx;
}
