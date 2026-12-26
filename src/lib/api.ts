import {
  blogPosts,
  companyInfo,
  faqs,
  industries,
  projects,
  services,
} from "@/data";
import {
  BlogPost,
  CompanyInfo,
  FAQ,
  Industry,
  Project,
  Service,
} from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") || "";
const ENABLE_REMOTE_API = process.env.NEXT_PUBLIC_ENABLE_REMOTE_API === "true";

async function fetchFromApiOrFallback<T>(endpoint: string, fallback: T): Promise<T> {
  if (!ENABLE_REMOTE_API || !API_BASE_URL) {
    return fallback;
  }

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 60 },
      headers: {
        Accept: "application/json",
      },
    });
    if (!res.ok) {
      return fallback;
    }
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export const apiClient = {
  getCompanyInfo: (): Promise<CompanyInfo> =>
    fetchFromApiOrFallback("/company", companyInfo),
  getServices: (): Promise<Service[]> =>
    fetchFromApiOrFallback("/services", services),
  getIndustries: (): Promise<Industry[]> =>
    fetchFromApiOrFallback("/industries", industries),
  getProjects: (): Promise<Project[]> =>
    fetchFromApiOrFallback("/projects", projects),
  getBlogPosts: (): Promise<BlogPost[]> =>
    fetchFromApiOrFallback("/blog", blogPosts),
  getFaqs: (): Promise<FAQ[]> =>
    fetchFromApiOrFallback("/faqs", faqs),
};

