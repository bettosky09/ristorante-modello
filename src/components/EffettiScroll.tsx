"use client";

import { useEffect } from "react";

/** Attiva effetti discreti quando gli elementi entrano in vista. */
export function EffettiScroll() {
  useEffect(() => {
    const riduci = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elementi = Array.from(
      document.querySelectorAll<HTMLElement>("[data-rivela]"),
    );

    if (riduci) {
      elementi.forEach((el) => el.classList.add("is-visibile"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visibile");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );

    elementi.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
