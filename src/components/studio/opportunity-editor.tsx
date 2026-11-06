"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, Check, Eye, ImagePlus, Save, Upload, X } from "lucide-react";
import type { Opportunity } from "@/lib/opportunities";
import type { DegreeLevel } from "@/types/scholarship";
import CustomSpinner from "../ui/custom-spinner";

const levels: DegreeLevel[] = ["Undergraduate", "Masters", "PhD", "Postgraduate", "Postdoctoral", "Short course"];
export default function OpportunityEditor({ post, busy, onChange, onSave, onClose, onUpload }: {
  post: Opportunity; busy: boolean; onChange: (post: Opportunity) => void;
  onSave: (event: FormEvent) => void; onClose: () => void; onUpload: (file: File) => Promise<void>;
}) {
  const [preview, setPreview] = useState(false);
  function field<K extends keyof Opportunity>(key: K, value: Opportunity[K]) { onChange({ ...post, [key]: value }); }
  return <form className="studio-editor" onSubmit={onSave}>
    <div className="studio-page-heading"><div><button type="button" className="studio-back" onClick={onClose} disabled={busy}><ArrowLeft size={15}/>Back to opportunities</button><h1>{post.id ? "Edit opportunity" : "New opportunity"}</h1><p>Share clear, accurate information and an official application link.</p></div><button type="button" className="studio-button button-secondary" onClick={() => setPreview(!preview)}><Eye size={16}/>{preview ? "Hide preview" : "Preview post"}</button></div>
    <div className="studio-editor-layout"><div className="studio-editor-fields">
      <section className="studio-panel"><div className="studio-panel-heading"><div><span className="studio-step">01</span><h2>The essentials</h2></div><span>Required information</span></div><div className="studio-form-grid">
        <label className="field-full">Opportunity title<input required maxLength={180} value={post.title} onChange={e => field("title", e.target.value)} placeholder="A clear, specific title"/></label>
        <label>Organisation<input required maxLength={150} value={post.organization} onChange={e => field("organization", e.target.value)}/></label>
        <label>Category<select value={post.category} onChange={e => field("category", e.target.value as Opportunity["category"])}>{["Scholarship", "Job", "Fellowship", "Opportunity"].map(c => <option key={c}>{c}</option>)}</select></label>
        <label>Location or work arrangement<input required maxLength={150} value={post.location} onChange={e => field("location", e.target.value)} placeholder="Country, region or Remote"/></label>
        <label>Funding or compensation<select value={post.funding} onChange={e => field("funding", e.target.value)}><option value="">Not specified</option>{["Fully funded", "Partially funded", "Programme dependent", "Paid", "Unpaid", "Free"].map(f => <option key={f}>{f}</option>)}</select></label>
        <label className="field-full">Short summary<textarea aria-label="Short summary" aria-describedby="summary-character-count" required rows={3} maxLength={500} value={post.summary} onChange={e => field("summary", e.target.value)}/><small id="summary-character-count">{post.summary.length}/500 characters</small></label>
      </div></section>
      <section className="studio-panel"><div className="studio-panel-heading"><div><span className="studio-step">02</span><h2>Details & eligibility</h2></div></div><div className="studio-form-grid">
        <label className="field-full">Full description<textarea required rows={7} maxLength={20000} value={post.description} onChange={e => field("description", e.target.value)}/></label>
        <label>Who can apply?<textarea rows={4} maxLength={5000} value={post.eligibility} onChange={e => field("eligibility", e.target.value)}/></label>
        <label>Benefits and coverage<textarea rows={4} maxLength={5000} value={post.benefits} onChange={e => field("benefits", e.target.value)}/></label>
        <fieldset className="field-full studio-levels"><legend>Eligible study levels</legend>{levels.map(level => <label key={level}><input type="checkbox" checked={post.degreeLevels?.includes(level) || false} onChange={e => field("degreeLevels", e.target.checked ? [...(post.degreeLevels || []), level] : (post.degreeLevels || []).filter(l => l !== level))}/>{level}</label>)}</fieldset>
      </div></section>
      <section className="studio-panel"><div className="studio-panel-heading"><div><span className="studio-step">03</span><h2>Application & timeline</h2></div></div><div className="studio-form-grid">
        <label className="field-full">Official application link<input type="url" required maxLength={2048} value={post.url} onChange={e => field("url", e.target.value)} placeholder="https://"/></label>
        <label>Application status<select value={post.applicationStatus || "check-dates"} onChange={e => field("applicationStatus", e.target.value as Opportunity["applicationStatus"])}><option value="check-dates">Check dates with provider</option><option value="active">Applications open</option><option value="closed">Closed / archived</option></select></label>
        <label>Closing date<input type="date" value={post.deadline} onChange={e => field("deadline", e.target.value)}/><small>Date-only cutoffs use the end of the day in UTC.</small></label>
        <label className="field-full">Timeline notes<textarea rows={3} maxLength={5000} value={post.deadlineNote || ""} onChange={e => field("deadlineNote", e.target.value)} placeholder="Include earlier stages, opening dates and the exact provider cutoff."/></label>
      </div></section>
      <section className="studio-panel"><div className="studio-panel-heading"><div><span className="studio-step">04</span><h2>Cover image</h2></div><span>Optional</span></div><div className="studio-upload"><ImagePlus size={28}/><div><strong>Add an image to the listing</strong><p>JPG, PNG, WebP or AVIF. Maximum 8 MB.</p></div><label className="studio-button button-secondary"><Upload size={15}/>Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} onChange={e => { const file = e.target.files?.[0]; if (file) void onUpload(file); }} className="studio-file-input"/></label></div><label>Or use an image URL<input type="text" inputMode="url" value={post.image} maxLength={2048} onChange={e => field("image", e.target.value)} placeholder="https://"/></label>{post.image && <div className="studio-image-preview"><img src={post.image} alt="Opportunity cover preview"/><button type="button" aria-label="Remove cover image" onClick={() => field("image", "")}><X size={16}/></button></div>}</section>
    </div><aside className="studio-editor-aside"><section className="studio-panel"><h2>Publishing</h2><p>Review the listing before making it public.</p><label>Visibility<select value={post.status} onChange={e => field("status", e.target.value as Opportunity["status"])}><option value="draft">Draft, visible to the team</option><option value="published">Published, visible to everyone</option></select></label><label className="studio-checkbox"><input type="checkbox" checked={post.featured} onChange={e => field("featured", e.target.checked)}/><span><strong>Feature this opportunity</strong><small>Prioritise it in recommended results.</small></span></label><button className="studio-button button-primary" disabled={busy}>{busy ? <CustomSpinner compact label="Saving changes..."/> : <><Save size={16}/>{post.status === "published" ? "Publish opportunity" : "Save draft"}</>}</button><button type="button" className="studio-button button-secondary" disabled={busy} onClick={onClose}>Cancel</button><div className="studio-publish-note"><Check size={15}/><span>Official link checked?<br/>Eligibility and dates reviewed?</span></div></section>{preview && <section className="studio-panel studio-post-preview">{post.image && <img src={post.image} alt=""/>}<span className="studio-pill">{post.category}</span><h2>{post.title || "Opportunity title"}</h2><p>{post.organization || "Organisation"}</p><div>{post.summary || "Your short summary will appear here."}</div><span>{post.location || "Location"}<ArrowUpRight size={16}/></span></section>}</aside></div>
  </form>;
}
