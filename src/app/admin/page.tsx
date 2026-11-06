import { redirect } from "next/navigation";
import DreamStudio from "@/components/dream-studio";
import { getSessionUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { getOpportunities, getPlatformSettings } from "@/lib/opportunities";
export const dynamic = "force-dynamic";
export const metadata = { title: "Team workspace", robots: { index: false, follow: false } };
export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  const [posts, settings] = await Promise.all([getOpportunities(true), getPlatformSettings()]);
  const db = user.role === "admin" ? await getDatabase() : null;
  const accounts = db ? await db.collection("account_managers").find({}, { projection: { _id: 0, email: 1, name: 1, active: 1 } }).toArray() : [];
  const managers = accounts.map(a => ({ email: String(a.email), name: String(a.name), active: Boolean(a.active) }));
  return <DreamStudio user={user} initialPosts={posts} initialSettings={settings} managers={managers} />;
}
