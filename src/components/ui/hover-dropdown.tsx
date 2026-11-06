"use client";

import type { ReactNode } from "react";
export default function HoverDropdown({ children }: { children: ReactNode }) {
  return <details className="portal-nav-dropdown"
    onPointerEnter={event => {
      if (event.pointerType !== "mouse" || !matchMedia("(hover: hover)").matches) return;
      document.querySelectorAll<HTMLDetailsElement>(".portal-nav-main nav details").forEach(d => { if (d !== event.currentTarget) d.open = false; });
      event.currentTarget.open = true;
    }}
    onPointerLeave={event => { if (!event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node) && !event.currentTarget.matches(":hover")) event.currentTarget.open = false; }}
    onClickCapture={event => { if (event.detail > 0 && (event.target as HTMLElement).closest("summary") && matchMedia("(hover: hover)").matches) { event.preventDefault(); event.currentTarget.open = true; } }}
  >{children}</details>;
}
