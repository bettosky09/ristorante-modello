"use client";

import { useEffect } from "react";

const DURATA_MS = 1800;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Rallenta lo scroll verso gli anchor interni, rispettando reduced-motion. */
export function ScrollMorbido() {
  useEffect(() => {
    const riduciMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function gestisciClick(evento: MouseEvent) {
      if (riduciMovimento.matches) return;
      if (
        evento.defaultPrevented ||
        evento.button !== 0 ||
        evento.metaKey ||
        evento.ctrlKey ||
        evento.shiftKey ||
        evento.altKey
      ) {
        return;
      }

      const target = evento.target;
      if (!(target instanceof Element)) return;
      const ancora = target.closest<HTMLAnchorElement>('a[href*="#"]');
      if (!ancora) return;

      const url = new URL(ancora.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const stessaPagina =
        url.pathname.replace(/\/$/, "") ===
        window.location.pathname.replace(/\/$/, "");
      if (!stessaPagina || !url.hash) return;

      const id = decodeURIComponent(url.hash.slice(1));
      const destinazione = document.getElementById(id);
      if (!destinazione) return;

      evento.preventDefault();
      const header = document.querySelector("header");
      const offset = (header?.getBoundingClientRect().height ?? 0) + 8;
      const top =
        destinazione.getBoundingClientRect().top + window.scrollY - offset;
      const partenza = window.scrollY;
      const distanza = Math.max(0, top) - partenza;
      const inizio = performance.now();

      function anima(ora: number) {
        const progresso = Math.min((ora - inizio) / DURATA_MS, 1);
        window.scrollTo(0, partenza + distanza * easeInOutCubic(progresso));
        if (progresso < 1) requestAnimationFrame(anima);
      }

      requestAnimationFrame(anima);
      window.history.pushState(null, "", url.hash);
    }

    document.addEventListener("click", gestisciClick);
    return () => document.removeEventListener("click", gestisciClick);
  }, []);

  return null;
}
