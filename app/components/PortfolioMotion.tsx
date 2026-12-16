"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";

const FluidGlass = dynamic(() => import("./react-bits/FluidGlass"), { ssr: false });
const Threads = dynamic(() => import("./react-bits/Threads"), { ssr: false });
const INTRO_KEY = "arittro:intro-seen";
const INTRO_DURATION = 1350;
const isFormControl = (element: EventTarget | null) =>
  element instanceof Element && Boolean(element.closest("form, input, textarea, select, [contenteditable=true]"));

export default function PortfolioMotion() {
  const [intro, setIntro] = useState(false);
  const [threads, setThreads] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreferenceChange = () => { if (media.matches) setIntro(false); };
    media.addEventListener("change", onPreferenceChange);

    let introTimer = 0;
    const start = window.setTimeout(() => {
      if (media.matches || window.location.hash || document.hidden || isFormControl(document.activeElement)) return;
      try {
        if (sessionStorage.getItem(INTRO_KEY)) return;
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch { /* Keep the entrance bounded even when storage is disabled. */ }
      setIntro(true);
      introTimer = window.setTimeout(() => setIntro(false), INTRO_DURATION);
    }, 0);

    const dismissOnInteraction = () => {
      window.clearTimeout(start);
      setIntro(false);
    };
    window.addEventListener("keydown", dismissOnInteraction);
    window.addEventListener("pointerdown", dismissOnInteraction);
    window.addEventListener("hashchange", dismissOnInteraction);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(introTimer);
      media.removeEventListener("change", onPreferenceChange);
      window.removeEventListener("keydown", dismissOnInteraction);
      window.removeEventListener("pointerdown", dismissOnInteraction);
      window.removeEventListener("hashchange", dismissOnInteraction);
    };
  }, []);

  useEffect(() => {
    if (intro) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const contact = document.getElementById("contact");
    const contactInView = () => {
      const bounds = contact?.getBoundingClientRect();
      return Boolean(bounds && bounds.top < window.innerHeight && bounds.bottom > 0);
    };
    const sync = () => setThreads(
      !preference.matches && !connection?.saveData && !document.hidden &&
      window.location.hash !== "#contact" && !contactInView() && !isFormControl(document.activeElement),
    );
    const observer = new IntersectionObserver(sync);
    if (contact) observer.observe(contact);
    const startup = window.setTimeout(sync, 420);
    const afterBlur = () => queueMicrotask(sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("focusin", sync);
    document.addEventListener("focusout", afterBlur);
    window.addEventListener("hashchange", sync);
    preference.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    return () => {
      window.clearTimeout(startup);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("focusin", sync);
      document.removeEventListener("focusout", afterBlur);
      window.removeEventListener("hashchange", sync);
      preference.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
    };
  }, [intro]);

  return (
    <>
      {intro && createPortal(
        <div className="portfolio-loader" aria-hidden="true">
          <div className="portfolio-loader-lens" />
          <span className="portfolio-loader-fallback">Look closer.</span>
          <FluidGlass text="Look closer." shape="lens" size={260} interaction="follow"
            refraction={1} dispersion={0.35} morphOnClick={false} maxDevicePixelRatio={1}
            background="transparent" textColor="#f4f3ec" color="#dcebc0" tint={0.16}>
            <span className="portfolio-loader-credit">arittro.c</span>
          </FluidGlass>
        </div>,
        document.body,
      )}
      {!intro && threads && (
        <div className="portfolio-threads" aria-hidden="true">
          <Threads color="#aeb9a9" accentColor="#cbe99d" lineCount={22} thickness={0.65}
            softness={0.9} speed={0.18} amplitude={1.1} distance={0.5}
            angle={-16} opacity={0.32} parting={0.2} fade={0.5} enableMouseInteraction />
        </div>
      )}
    </>
  );
}
