import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { getOpportunities } from "@/lib/opportunities";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getOpportunities().catch(() => []);
  return [{ url: siteUrl, changeFrequency: "daily", priority: 1 }, ...posts.map(p => ({ url: `${siteUrl}/opportunities/${p.id}`, lastModified: new Date(p.updatedAt), changeFrequency: "weekly" as const, priority: .8 }))];
}
