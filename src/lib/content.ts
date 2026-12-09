import { readFileSync } from "fs";
import path from "path";
import { kv, CONTENT_DRAFT_KEY, CONTENT_KEY, CONTENT_PUBLISHED_KEY } from "@/lib/kv";

const CONTENT_PATH = path.join(process.cwd(), "data", "content.json");

export type SiteSettings = {
  siteName?: string;
  phone?: string;
  email?: string;
  address?: string;
  facebook?: string;
  mapsUrl?: string;
  stripeBillingUrl?: string;
  billingPlan?: string;
  billingStatus?: string;
  nextStep?: string;
  onboardingNotes?: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  imageUrl?: string;
  imageAspect?: "landscape" | "square" | "portrait";
  imageCrop?: { zoom?: number; x?: number; y?: number };
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category?: "featured" | "cafe" | "sweets";
  imageUrl?: string;
  imageAspect?: "landscape" | "square" | "portrait";
  imageCrop?: { zoom?: number; x?: number; y?: number };
  price?: string;
  availability?: string;
};

export type LifeAtHubPhoto = {
  id: string;
  imageUrl: string;
  imageAspect?: "landscape" | "square" | "portrait";
  imageCrop?: { zoom?: number; x?: number; y?: number };
  caption: string;
};

export type UpcomingItem = {
  ticketLabel?: string;
  imageFit?: "cover" | "contain";
  location?: string;
  ticketUrl?: string;
  id: string;
  title: string;
  date?: string;
  time?: string;
  price?: string;
  details?: string;
  description: string;
  imageUrl?: string;
  imageAspect?: "landscape" | "square" | "portrait";
  imageCrop?: { zoom?: number; x?: number; y?: number };
};

export type SiteContent = {
  settings?: SiteSettings;
  onboarding?: {
    billingLinkReady?: boolean;
    contractShared?: boolean;
    hostingAnswered?: boolean;
    photosReceived?: boolean;
    portalWalkthroughDone?: boolean;
    voiceReviewed?: boolean;
  };
  events?: Array<{ id: string; emoji: string; title: string; description: string }>;
  amenities?: Array<{ id: string; icon: string; title: string; description: string }>;
  blogPosts?: BlogPost[];
  menuItems?: MenuItem[];
  lifeAtHubPhotos?: LifeAtHubPhoto[];
  upcomingItems?: UpcomingItem[];
  flyerBudget?: {
    monthlyLimit: number;
    used: number;
    resetMonth: string;
    extraRequested?: boolean;
    requestNote?: string;
  };
  reviews?: Array<{ id: string; stars: number; text: string; author: string }>;
  announcements?: Array<{ id: string; title: string; body: string; active: boolean }>;
  inquiries?: Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    eventType: string;
    preferredDate: string;
    guestCount: string;
    foodNeeds: string;
    message: string;
    createdAt: string;
    status: "new" | "contacted" | "booked" | "closed";
  }>;
};

function readLocalContent(): SiteContent {
  const raw = readFileSync(CONTENT_PATH, "utf8");
  return JSON.parse(raw) as SiteContent;
}

export async function getSiteContent(mode: "published" | "draft" = "published"): Promise<SiteContent> {
  const hasKvConfig = !!process.env.KV_REST_API_URL && !!process.env.KV_REST_API_TOKEN;
  const localContent = readLocalContent();

  if (hasKvConfig) {
    try {
      if (mode === "draft") {
        const draftData = await kv.get<SiteContent>(CONTENT_DRAFT_KEY);
        if (draftData) return draftData;
      }
      const publishedData = await kv.get<SiteContent>(CONTENT_PUBLISHED_KEY);
      if (publishedData) return publishedData;
      const legacyData = await kv.get<SiteContent>(CONTENT_KEY);
      if (legacyData) return legacyData;
    } catch {
      // Fallback for local/dev or missing KV.
    }
  }

  return localContent;
}
