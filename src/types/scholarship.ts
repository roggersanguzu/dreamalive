export type ApplicationStatus = "active" | "closed" | "check-dates";
export type DegreeLevel = "Undergraduate" | "Masters" | "PhD" | "Postdoctoral" | "Short course" | "Postgraduate";
export type CatalogueRecord = {
  title: string; provider: string; country: string; url: string;
  funding?: string; degrees?: DegreeLevel[]; summary?: string;
  eligibility?: string; benefits?: string; deadline?: string; deadlineNote?: string;
  applicationStatus?: ApplicationStatus; featured?: boolean; image?: string;
  sourceUrl?: string; amount?: string;
};
