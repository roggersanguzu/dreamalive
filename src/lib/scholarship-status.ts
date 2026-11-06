import type { Opportunity } from "./opportunities";
import type { ApplicationStatus } from "@/types/scholarship";
export function applicationStatus(post: Opportunity, now = Date.now()): ApplicationStatus {
  if (post.deadline && now > Date.parse(`${post.deadline}T23:59:59Z`)) return "closed";
  if (post.applicationStatus) return post.applicationStatus;
  return post.deadline ? "active" : "check-dates";
}
export const statusLabels = { active: "Applications open", closed: "Closed / archived", "check-dates": "Check dates" };
export function deadlineLabel(deadline: string) {
  return deadline ? new Date(`${deadline}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "See provider timeline";
}
