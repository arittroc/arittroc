"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";

const SwarmCursor = dynamic(() => import("./react-bits/SwarmCursor"), { ssr: false });
const INTRO_KEY = "arittro:loading-seen";
const MIN_INTRO_MS = 2500;
const MAX_INTRO_MS = 4200;
const isFormControl = (element: EventTarget | null) =>
  element instanceof Element && Boolean(element.closest("form, input, textarea, select, [contenteditable=true]"));

export default function PortfolioMotion({ showIntro }: { showIntro: boolean }) {
  const [intro, setIntro] = useState(false);
  const [particleCount, setParticleCount] = useState(0);

  useEffect(() => {
    if (!showIntro) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    let minTimer = 0;
    let maxTimer = 0;
    let observer: MutationObserver | undefined;
    const dismiss = () => {
      window.clearTimeout(start);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      observer?.disconnect();
      setIntro(false);
    };
    const onPreferenceChange = () => { if (media.matches) dismiss(); };
    const start = window.setTimeout(() => {
      if (media.matches || window.location.hash || document.hidden || isFormControl(document.activeElement)) return;
      try {
        if (sessionStorage.getItem(INTRO_KEY)) return;
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch { /* Keep the entrance bounded even when storage is disabled. */ }
      setIntro(true);
      minTimer = window.setTimeout(() => {
        const headline = document.getElementById("portfolio-title");
        const finishWhenReady = () => {
          if (!headline?.querySelector(".tech-text:not([data-ready])")) dismiss();
        };
        if (headline) {
          observer = new MutationObserver(finishWhenReady);
          observer.observe(headline, { subtree: true, attributes: true, attributeFilter: ["data-ready"] });
        }
        finishWhenReady();
      }, MIN_INTRO_MS);
      maxTimer = window.setTimeout(dismiss, MAX_INTRO_MS);
    }, 0);

    media.addEventListener("change", onPreferenceChange);
    window.addEventListener("keydown", dismiss);
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("hashchange", dismiss);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      observer?.disconnect();
      media.removeEventListener("change", onPreferenceChange);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("hashchange", dismiss);
    };
  }, [showIntro]);

  useEffect(() => {
    if (intro) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(any-pointer: fine)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const contact = document.getElementById("contact");
    const contactInView = () => {
      const bounds = contact?.getBoundingClientRect();
      return Boolean(bounds && bounds.top < window.innerHeight && bounds.bottom > 0);
    };
    const sync = () => {
      const pause = preference.matches || connection?.saveData || document.hidden
        || window.location.hash === "#contact" || contactInView() || isFormControl(document.activeElement);
      const constrained = !finePointer.matches || (deviceMemory !== undefined && deviceMemory <= 4)
        || navigator.hardwareConcurrency <= 4;
      setParticleCount(pause ? 0 : constrained ? 220 : 480);
    };
    const observer = new IntersectionObserver(sync);
    if (contact) observer.observe(contact);
    const startup = window.setTimeout(sync, 420);
    const afterBlur = () => queueMicrotask(sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("focusin", sync);
    document.addEventListener("focusout", afterBlur);
    window.addEventListener("hashchange", sync);
    preference.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    return () => {
      window.clearTimeout(startup);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("focusin", sync);
      document.removeEventListener("focusout", afterBlur);
      window.removeEventListener("hashchange", sync);
      preference.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
    };
  }, [intro]);

  return (
    <>
      {intro && createPortal(
        <div className="portfolio-loader" role="status" aria-label="Loading portfolio">
          <div aria-hidden="true">
            <span className="portfolio-mark">arittro<span>.c</span></span>
            <span className="portfolio-loader-track" />
          </div>
        </div>,
        document.body,
      )}
      {!intro && particleCount > 0 && (
        <div className="portfolio-swarm" aria-hidden="true">
          <SwarmCursor count={particleCount} size={2.6} spread={90} swirl={0.6} clickEffect="burst"
            color="#708457" accentColor="#d5efaa" dpr={particleCount <= 220 ? 1 : 1.25}
            maxFps={particleCount <= 220 ? 30 : 60}
            targets=".portfolio-stage-link, .portfolio-works-index a" />
        </div>
      )}
    </>
  );
}
