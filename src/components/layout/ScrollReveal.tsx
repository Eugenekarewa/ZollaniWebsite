"use client";

import { useEffect } from "react";

export const ScrollReveal = () => {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let observer: IntersectionObserver | null = null;
    let idleCallbackId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const startObserving = () => {
      if (cancelled) return;

      const targets = document.querySelectorAll("main section, main article");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-scroll-reveal", "visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
      );

      targets.forEach((target) => {
        target.setAttribute("data-scroll-reveal", "pending");
        observer?.observe(target);
      });
    };

    if ("requestIdleCallback" in window) {
      idleCallbackId = window.requestIdleCallback(startObserving, { timeout: 1200 });
    } else {
      timeoutId = setTimeout(startObserving, 300);
    }

    return () => {
      cancelled = true;
      if (idleCallbackId !== undefined) {
        window.cancelIdleCallback(idleCallbackId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
      observer?.disconnect();
    };
  }, []);

  return null;
};
