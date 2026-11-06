"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useExperience } from "./experience-provider";

export default function ScrollMotion() {
  const pathname = usePathname();
  const { preferences } = useExperience();
  useEffect(() => {
    if (preferences.reducedMotion || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const selector = ".portal-section-heading,.scholarship-card,.roadmap-grid>article,.about-photo,.about-copy,.portal-inclusion,.faq-layout>div,.studio-stat,.studio-panel";
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("has-entered"); reveal.unobserve(entry.target); }
    }, { threshold: 0.07, rootMargin: "0px 0px -24px 0px" });
    const observe = () => document.querySelectorAll<HTMLElement>(selector).forEach(node => {
      if (node.dataset.motionReady) return;
      node.dataset.motionReady = "true";
      const rect = node.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) node.classList.add("has-entered");
      else reveal.observe(node);
    });
    observe();
    const changes = new MutationObserver(observe);
    changes.observe(document.body, { childList: true, subtree: true });
    return () => { reveal.disconnect(); changes.disconnect(); document.querySelectorAll<HTMLElement>("[data-motion-ready]").forEach(n => { delete n.dataset.motionReady; n.classList.remove("has-entered"); }); };
  }, [pathname, preferences.reducedMotion]);
  return null;
}
