import { redirect } from "next/navigation";
import AdminLogin from "@/components/admin-login";
import { getSessionUser } from "@/lib/auth";
export const metadata = { title: "Team sign in", robots: { index: false, follow: false } };
export default async function LoginPage() {
  if (await getSessionUser()) redirect("/admin");
  return <AdminLogin />;
}
