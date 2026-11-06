"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
type Preferences = { theme: "light" | "dark" | "system"; largeText: boolean; contrast: boolean; reducedMotion: boolean };
const defaults: Preferences = { theme: "light", largeText: false, contrast: false, reducedMotion: false };
const ExperienceContext = createContext({ preferences: defaults, resolvedTheme: "light" as "light" | "dark", update: (_updates: Partial<Preferences>) => {} });
export function useExperience() { return useContext(ExperienceContext); }
export default function ExperienceProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(defaults);
  const [ready, setReady] = useState(false);
  const [systemDark, setSystemDark] = useState(false);
  const resolvedTheme = preferences.theme === "system" ? systemDark ? "dark" : "light" : preferences.theme;
  useEffect(() => { const media = matchMedia("(prefers-color-scheme: dark)"); setSystemDark(media.matches); const sync = () => setSystemDark(media.matches); media.addEventListener("change", sync); try { const saved = JSON.parse(localStorage.getItem("dream-alive-experience") || "null"); if (saved) setPreferences({ theme: saved.theme === "system" ? "system" : saved.theme === "dark" ? "dark" : "light", largeText: saved.largeText === true, contrast: saved.contrast === true, reducedMotion: saved.reducedMotion === true }); } catch {} setReady(true); return () => media.removeEventListener("change", sync); }, []);
  useEffect(() => { if (!ready) return; const html = document.documentElement; html.dataset.portalTheme = resolvedTheme; html.style.colorScheme = resolvedTheme; html.dataset.largeText = String(preferences.largeText); html.dataset.highContrast = String(preferences.contrast); html.dataset.reducedMotion = String(preferences.reducedMotion); }, [preferences, ready, resolvedTheme]);
  function update(updates: Partial<Preferences>) { setPreferences(current => { const next = { ...current, ...updates }; try { localStorage.setItem("dream-alive-experience", JSON.stringify(next)); } catch {} return next; }); }
  return <ExperienceContext value={{ preferences, resolvedTheme, update }}>{children}</ExperienceContext>;
}
