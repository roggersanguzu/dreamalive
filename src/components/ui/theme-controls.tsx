"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useExperience } from "./experience-provider";

export default function ThemeControls({ compact = false }: { compact?: boolean }) {
  const { preferences, update } = useExperience();
  return <div className={`theme-controls ${compact ? "theme-controls-compact" : ""}`} role="group" aria-label="Appearance">
    <button type="button" aria-label="Use light theme" aria-pressed={preferences.theme === "light"} onClick={() => update({ theme: "light" })}><Sun size={16}/>{!compact && <span>Light</span>}</button>
    <button type="button" aria-label="Use dark theme" aria-pressed={preferences.theme === "dark"} onClick={() => update({ theme: "dark" })}><Moon size={16}/>{!compact && <span>Dark</span>}</button>
    {!compact && <button type="button" aria-label="Use system theme" aria-pressed={preferences.theme === "system"} onClick={() => update({ theme: "system" })}><Monitor size={16}/><span>System</span></button>}
  </div>;
}
