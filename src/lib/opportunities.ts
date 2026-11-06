import { getDatabase } from "./db";
import { scholarshipCatalogue } from "@/data/scholarships";
import type { ApplicationStatus, DegreeLevel } from "@/types/scholarship";

export const categories = ["Scholarship", "Job", "Fellowship", "Opportunity"] as const;
export type Category = typeof categories[number];
export type Opportunity = {
  id: string; title: string; organization: string; category: Category;
  summary: string; description: string; eligibility: string; benefits: string;
  location: string; funding: string; deadline: string; url: string; image: string;
  featured: boolean; status: "draft" | "published"; createdAt: string; updatedAt: string; author: string;
  degreeLevels?: DegreeLevel[]; applicationStatus?: ApplicationStatus; sourceUrl?: string;
  checkedAt?: string; deadlineNote?: string; amount?: string; catalogue?: boolean; deleted?: boolean;
};
export type Social = { name: string; url: string };
export type PlatformSettings = { socials: Social[] };
export const defaultSettings: PlatformSettings = {
  socials: [{ name: "LinkedIn", url: "https://www.linkedin.com/company/dream-alive-network/" }],
};

export async function getOpportunities(includeDrafts = false): Promise<Opportunity[]> {
  try {
    const db = await getDatabase();
    if (!db) return [...scholarshipCatalogue];
    const stored = await db.collection<Opportunity>("opportunities")
      .find({}, { projection: { _id: 0, ...(includeDrafts ? {} : { author: 0 }) } }).toArray();
    const merged = new Map(scholarshipCatalogue.map(p => [p.id, p]));
    for (const post of stored) merged.set(post.id, post);
    return [...merged.values()].filter(p => !p.deleted && (includeDrafts || p.status === "published"))
      .sort((a, b) => Number(b.featured) - Number(a.featured) || b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    if (includeDrafts) throw error;
    return [...scholarshipCatalogue];
  }
}
export async function getPlatformSettings(): Promise<PlatformSettings> {
  const db = await getDatabase();
  if (!db) return defaultSettings;
  const settings = await db.collection("platform_settings").findOne({ key: "dream-alive" });
  return settings ? { socials: settings.socials || [] } : defaultSettings;
}
export function safeUrl(value: unknown) {
  if (typeof value !== "string" || value.length > 2048) return false;
  try { return ["http:", "https:"].includes(new URL(value).protocol); } catch { return false; }
}
export function validateOpportunity(value: unknown): string | null {
  if (!value || typeof value !== "object") return "Provide the post details.";
  const p = value as Record<string, unknown>;
  for (const [key, max] of [["title", 180], ["organization", 150], ["summary", 500], ["description", 20000], ["location", 150]] as const) {
    if (typeof p[key] !== "string" || !p[key].trim() || p[key].length > max) return `Provide ${key} (up to ${max} characters).`;
  }
  if (!categories.includes(p.category as Category)) return "Choose a valid category.";
  if (!["draft", "published"].includes(p.status as string)) return "Choose a valid publishing status.";
  if (!safeUrl(p.url)) return "Provide a valid http or https application link.";
  if (p.applicationStatus !== undefined && !["active", "closed", "check-dates"].includes(p.applicationStatus as string)) return "Choose a valid application status.";
  if (p.image && !safeUrl(p.image) && !(typeof p.image === "string" && /^\/images\/[a-zA-Z0-9/_-]+\.(jpg|jpeg|png|webp|avif)$/.test(p.image) && !p.image.includes(".."))) return "Provide a valid image URL or a local image path.";
  if (p.degreeLevels !== undefined && (!Array.isArray(p.degreeLevels) || p.degreeLevels.length > 6 || p.degreeLevels.some(d => !["Undergraduate", "Masters", "PhD", "Postdoctoral", "Short course", "Postgraduate"].includes(d)))) return "Choose valid study levels.";
  if (p.deadlineNote !== undefined && (typeof p.deadlineNote !== "string" || p.deadlineNote.length > 5000)) return "Timeline notes must be at most 5,000 characters.";
  for (const key of ["eligibility", "benefits", "funding", "image", "deadline"]) {
    if (typeof p[key] !== "string" || (p[key] as string).length > (key === "eligibility" || key === "benefits" ? 5000 : 2048)) return `Invalid ${key}.`;
  }
  if (p.deadline && (!/^\d{4}-\d{2}-\d{2}$/.test(p.deadline as string) || !Number.isFinite(Date.parse(p.deadline as string)) || new Date(p.deadline as string).toISOString().slice(0, 10) !== p.deadline)) return "Choose a valid deadline.";
  return null;
}
export function postFields(p: Opportunity) {
  return Object.fromEntries(["title", "organization", "category", "summary", "description", "eligibility", "benefits", "location", "funding", "deadline", "url", "image", "featured", "status", ...(p.applicationStatus ? ["applicationStatus"] : []), ...(p.degreeLevels ? ["degreeLevels"] : []), ...(p.deadlineNote !== undefined ? ["deadlineNote"] : [])].map(key => [key, typeof p[key as keyof Opportunity] === "string" ? (p[key as keyof Opportunity] as string).trim() : key === "featured" ? p.featured === true : p[key as keyof Opportunity]]));
}
