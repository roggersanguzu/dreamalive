import type { Opportunity } from "@/lib/opportunities";
import type { CatalogueRecord, DegreeLevel } from "@/types/scholarship";
import cambridgeAwards from "./cambridge-awards.json";
import { flagshipScholarships } from "./flagship-scholarships";
const checkedAt = "2026-11-06";
function slug(value: string) { return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function toPost(record: CatalogueRecord, id: string): Opportunity {
  return { id, title: record.title, organization: record.provider, category: "Scholarship", location: record.country,
    summary: record.summary || `Explore ${record.title} with ${record.provider}. Review the official eligibility, award coverage and application process before applying.`,
    description: record.summary || `${record.title} is listed as a funding pathway by ${record.provider}. Follow the official source for the full award terms, eligible courses, applicant restrictions and application process.`,
    eligibility: record.eligibility || "Eligibility is specific to this award. Check nationality or residency, course, academic background and any college or departmental restrictions on the official provider page.",
    benefits: record.benefits || "Award coverage and value are determined by the provider. Confirm whether tuition, maintenance, travel and other costs are included before making financial plans.",
    funding: record.funding || "Programme dependent", deadline: record.deadline || "", url: record.url,
    image: record.image ? `/images/opportunities/${record.image}.jpg` : "", featured: Boolean(record.featured),
    status: "published", createdAt: `${checkedAt}T00:00:00Z`, updatedAt: `${checkedAt}T00:00:00Z`, author: "Dream Alive Network editorial catalogue",
    degreeLevels: record.degrees || ["Postgraduate"], applicationStatus: record.applicationStatus || "check-dates",
    sourceUrl: record.sourceUrl || record.url, checkedAt, deadlineNote: record.deadlineNote || "Application windows and scholarship availability can change. Confirm the current cycle with the provider.", amount: record.amount, catalogue: true,
  };
}
const cambridge = cambridgeAwards.map(record => {
  const dateText = record.deadline.replace(/^Close[sd]:\s*/, "");
  const date = /^\d{1,2}\s+[A-Za-z]+\s+\d{4}/.test(dateText) ? Date.parse(dateText.replace(/\(.*$/, "").trim()) : NaN;
  const deadline = Number.isFinite(date) ? new Date(date).toISOString().slice(0, 10) : "";
  const degrees: DegreeLevel[] = /phd|doctoral/i.test(record.title) ? ["PhD"] : /master|mphil|mres/i.test(record.title) ? ["Masters"] : ["Postgraduate"];
  return toPost({ title: record.title, provider: `${record.provider} · University of Cambridge`, country: "United Kingdom", url: new URL(record.url, "https://www.student-funding.cam.ac.uk").href, degrees,
    deadline, deadlineNote: `${dateText}. Imported from the Cambridge funding directory; award eligibility and cycle details must be confirmed on the linked record.`,
    amount: record.amount, applicationStatus: deadline ? (Date.parse(deadline) < Date.parse(checkedAt) ? "closed" : "active") : "check-dates",
    summary: `Postgraduate funding listed by ${record.provider} at Cambridge. Award value: ${record.amount || "see provider"}. Review course, college and applicant eligibility on the official record.`,
  }, `cambridge-${record.url.split("/").pop()}`);
});
export const scholarshipCatalogue: Opportunity[] = [...flagshipScholarships.map(r => toPost(r, `award-${slug(r.title)}`)), ...cambridge];
export function cataloguePost(id: string) { return scholarshipCatalogue.find(p => p.id === id); }
