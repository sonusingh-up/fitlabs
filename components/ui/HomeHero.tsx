"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { heroStageMarkup } from "./heroStageMarkup";

// Per-slide "Read the full review" destinations (slide order: Seed, Dymatize, TL).
const REVIEW_URLS = [
  "/reviews/seed-ds-01",
  "/reviews/dymatize-iso100-review-2026",
  "/reviews/transparent-labs-bulk-black-review",
];
const AUTO_MS = 6000;

/**
 * Featured-review hero imported from the FitLabs_Hero design export.
 * The exact export markup is injected (so the annotated scorecard layout and
 * connector lines stay pixel-faithful); this component re-attaches the
 * behaviour the design tool's runtime provided: a 3-slide auto-rotating
 * carousel, animated stat counters, hover states, per-slide CTA links, and
 * a scale-to-fit for viewports narrower than the 1280px design.
 */
export default function HomeHero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const stage = wrap.firstElementChild as HTMLElement | null;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const panels = Array.from(wrap.querySelectorAll<HTMLElement>(".flpanel"));
    const dots = Array.from(wrap.querySelectorAll<HTMLElement>('[data-role="dot"]'));
    const counter = wrap.querySelector<HTMLElement>('[data-role="counter"]');
    const autofill = wrap.querySelector<HTMLElement>('[data-role="autofill"]');
    const prev = wrap.querySelector<HTMLElement>('[data-role="prev"]');
    const next = wrap.querySelector<HTMLElement>('[data-role="next"]');
    let active = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    // ── Scale-to-fit: full-bleed at ≥1280, else scale the 1280 design down ──
    const fit = () => {
      const cw = wrap.clientWidth;
      if (cw >= 1280) {
        stage.style.width = cw + "px";
        stage.style.transform = "none";
        wrap.style.height = "652px";
      } else {
        const s = cw / 1280;
        stage.style.width = "1280px";
        stage.style.transformOrigin = "top left";
        stage.style.transform = `scale(${s})`;
        wrap.style.height = 652 * s + "px";
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);

    // ── Animated stat counters for the active slide ──
    const animateCounts = (panel: HTMLElement) => {
      panel.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = parseFloat(el.getAttribute("data-count") || "0");
        const suffix = el.getAttribute("data-suffix") || "";
        const isInt = Number.isInteger(target);
        const fmt = (v: number) =>
          (isInt ? Math.round(v).toLocaleString("en-US") : v.toFixed(1)) + suffix;
        if (reduce) { el.textContent = fmt(target); return; }
        const dur = 1100;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(target * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };

    const setActive = (idx: number) => {
      active = (idx + panels.length) % panels.length;
      panels.forEach((p, i) =>
        p.setAttribute("data-state", i === active ? "active" : i > active ? "next" : "prev")
      );
      dots.forEach((d, i) => {
        d.style.width = i === active ? "26px" : "8px";
        d.style.background = i === active ? "#0F7A5A" : "rgba(12,27,18,.28)";
      });
      if (counter) counter.textContent = `0${active + 1} / 0${panels.length}`;
      animateCounts(panels[active]);
      restartAuto();
    };

    const restartAuto = () => {
      if (timer) clearTimeout(timer);
      if (autofill) {
        autofill.style.transition = "none";
        autofill.style.width = "0%";
        if (!reduce) {
          requestAnimationFrame(() => {
            autofill.style.transition = `width ${AUTO_MS}ms linear`;
            autofill.style.width = "100%";
          });
        }
      }
      if (!reduce) timer = setTimeout(() => setActive(active + 1), AUTO_MS);
    };

    // ── Controls ──
    const onPrev = () => setActive(active - 1);
    const onNext = () => setActive(active + 1);
    prev?.addEventListener("click", onPrev);
    next?.addEventListener("click", onNext);
    [prev, next].forEach((el) => {
      if (!el) return;
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
    });
    const dotHandlers: Array<() => void> = [];
    dots.forEach((d, i) => {
      const h = () => setActive(i);
      dotHandlers.push(h);
      d.addEventListener("click", h);
      d.setAttribute("role", "button");
      d.setAttribute("tabindex", "0");
      d.setAttribute("aria-label", `Show featured review ${i + 1}`);
    });

    // ── Per-slide CTA links ──
    panels.forEach((panel, i) => {
      panel.querySelectorAll<HTMLElement>("span,div").forEach((el) => {
        if (el.children.length) return;
        const t = (el.textContent || "").trim();
        if (t.startsWith("Read the full review")) {
          el.style.cursor = "pointer";
          el.setAttribute("role", "link");
          el.addEventListener("click", () => router.push(REVIEW_URLS[i] || "/reviews"));
        } else if (t === "How we score") {
          el.style.cursor = "pointer";
          el.setAttribute("role", "link");
          el.addEventListener("click", () => router.push("/methodology"));
        }
      });
    });

    // ── Hover states (design tool used a non-standard `style-hover` attr) ──
    const hoverEls = Array.from(wrap.querySelectorAll<HTMLElement>("[style-hover]"));
    const hoverCleanups: Array<() => void> = [];
    hoverEls.forEach((el) => {
      const hover = el.getAttribute("style-hover") || "";
      const base = el.style.cssText;
      if (!/transition/.test(base)) {
        el.style.transition = "background .2s ease, transform .2s ease, box-shadow .2s ease, color .2s ease";
      }
      const enter = () => { el.style.cssText = el.style.cssText + ";" + hover; };
      const leave = () => { el.style.cssText = base; };
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      hoverCleanups.push(() => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    });

    setActive(0);

    return () => {
      if (timer) clearTimeout(timer);
      ro.disconnect();
      prev?.removeEventListener("click", onPrev);
      next?.removeEventListener("click", onNext);
      dots.forEach((d, i) => d.removeEventListener("click", dotHandlers[i]));
      hoverCleanups.forEach((fn) => fn());
    };
  }, [router]);

  return (
    <div
      ref={wrapRef}
      className="homehero-fit"
      aria-label="Featured supplement reviews"
      dangerouslySetInnerHTML={{ __html: heroStageMarkup }}
    />
  );
}
