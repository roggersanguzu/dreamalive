"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import Brand from "./ui/brand";
import ThemeControls from "./ui/theme-controls";
export default function AdminLogin() {
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [visible, setVisible] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError(""); const form = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: form.get("email"), password: form.get("password") }) });
      const data = await r.json(); if (!r.ok) throw Error(data.error || "Unable to sign in."); window.location.assign("/admin");
    } catch(e) { setError(e instanceof Error ? e.message : "Unable to connect."); setBusy(false); }
  }
  return <div className="da-site"><header className="da-header"><Brand /><ThemeControls/><Link href="/" className="da-text-link">Back to opportunities ↗</Link></header><main id="main-content" className="da-login"><section className="da-login-story"><span className="da-eyebrow">THE PEOPLE BEHIND THE POSSIBILITIES</span><h1>A small team.<br /><em>A world of impact.</em></h1><p>Every opportunity you share could be the beginning of someone’s next chapter.</p><div className="da-login-spark">✳</div><span>DREAM ALIVE NETWORK · KEEPING DREAMS ALIVE</span></section><section className="da-login-card"><span className="da-eyebrow">YOUR TEAM WORKSPACE</span><h2>Welcome back<span>.</span></h2><p>Sign in to keep possibilities moving forward.</p><form className="da-form" onSubmit={submit}>{error && <div className="da-alert da-error" role="alert">{error}</div>}<label>Email address<input name="email" type="email" autoComplete="username" required maxLength={254} placeholder="you@example.org" /></label><label>Password<div className="da-password"><input name="password" type={visible ? "text" : "password"} autoComplete="current-password" required maxLength={256} /><button type="button" onClick={() => setVisible(!visible)} aria-pressed={visible}>{visible ? "Hide" : "Show"}</button></div></label><button className="da-button da-dark" disabled={busy}>{busy ? "Signing in…" : "Enter workspace ↗"}</button></form><p className="da-login-note">For the main administrator and authorised account managers. Need access? Contact your platform administrator.</p></section></main></div>;
}
