"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { heroStageMarkup } from "./heroStageMarkup";

// Per-slide "Read the full review" destinations (slide order: Seed, Dymatize, TL).
const REVIEW_URLS = [
  "/reviews/seed-ds-01",
  "/reviews/dymatize-iso100-review-2026",
  "/reviews/transparent-labs-bulk-black-review",
];
const AUTO_MS = 6000;

// Data for the purpose-built mobile hero (mirrors the 3 desktop slides).
type Slide = {
  category: string;
  headline: string;
  headlineEm: string;
  desc: string;
  image: string;
  alt: string;
  fsp: string;
  badge: string;
  pillars: { name: string; score: string; note: string }[];
  tags: string[];
  trust: string[];
  reviewUrl: string;
};
const SLIDES: Slide[] = [
  {
    category: "Gut Health",
    headline: "Every strain,",
    headlineEm: "counted & scored.",
    desc: "Seed DS-01 Daily Synbiotic, dissected on formula, transparency, testing & value.",
    image: "/hero/seed-product.webp",
    alt: "Seed DS-01 Daily Synbiotic",
    fsp: "9.2",
    badge: "Editor’s Choice",
    pillars: [
      { name: "Formula", score: "9.4", note: "24 strains, AFU-verified" },
      { name: "Transparency", score: "9.0", note: "Full label disclosure" },
      { name: "Testing", score: "9.3", note: "Third-party verified" },
    ],
    tags: ["Gut + digestion", "Reduces bloating"],
    trust: ["Third-party tested", "Every claim cited"],
    reviewUrl: "/reviews/seed-ds-01",
  },
  {
    category: "Protein",
    headline: "Every scoop,",
    headlineEm: "measured by the gram.",
    desc: "Dymatize ISO100, dissected on protein purity, amino profile, mixability & value.",
    image: "/hero/dymatize-product.webp",
    alt: "Dymatize ISO100",
    fsp: "9.0",
    badge: "Top Isolate",
    pillars: [
      { name: "Formula", score: "9.2", note: "25g hydrolyzed isolate" },
      { name: "Purity", score: "9.4", note: "Zero amino spiking" },
      { name: "Value", score: "8.6", note: "Cost-per-25g leader" },
    ],
    tags: ["Muscle recovery", "Low lactose"],
    trust: ["Informed-Sport certified", "Every claim cited"],
    reviewUrl: "/reviews/dymatize-iso100-review-2026",
  },
  {
    category: "Pre-Workout",
    headline: "Every dose,",
    headlineEm: "printed on the label.",
    desc: "Transparent Labs BULK, dissected on dosing, stimulants, transparency & value.",
    image: "/hero/tl-product.webp",
    alt: "Transparent Labs BULK",
    fsp: "9.1",
    badge: "Best Transparency",
    pillars: [
      { name: "Formula", score: "9.3", note: "Clinically dosed actives" },
      { name: "Transparency", score: "9.6", note: "Zero proprietary blends" },
      { name: "Testing", score: "9.0", note: "Batch-tested lots" },
    ],
    tags: ["Energy + focus", "Pump support"],
    trust: ["Zero proprietary blends", "Every claim cited"],
    reviewUrl: "/reviews/transparent-labs-bulk-black-review",
  },
];

/**
 * Featured-review hero imported from the FitLabs_Hero design export.
 *
 * Desktop (≥768px): the exact export markup is injected so the annotated
 * scorecard layout and connector lines stay pixel-faithful; this component
 * re-attaches the design tool's behaviour (auto-rotate, prev/next, dots,
 * counters, hover, per-slide CTA links) and scales the 1280px design to fit.
 *
 * Mobile (<768px): a purpose-built, full-size stacked layout driven by the
 * same slide data — no shrinking the desktop design down to unreadable text.
 */
export default function HomeHero() {
  return (
    <>
      <DesktopHero />
      <MobileHero />
    </>
  );
}

function DesktopHero() {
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

    // ── Scale-to-fit: full-bleed at ≥1280, else scale the 1280 design down.
    // Skips when hidden (mobile breakpoint) so we don't compute scale 0.
    const fit = () => {
      const cw = wrap.clientWidth;
      if (!cw) return;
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

    // Hover states (design tool used a non-standard `style-hover` attr).
    const hoverCleanups: Array<() => void> = [];
    Array.from(wrap.querySelectorAll<HTMLElement>("[style-hover]")).forEach((el) => {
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

function MobileHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), AUTO_MS);
    return () => clearInterval(t);
  }, []);

  const s = SLIDES[active];

  return (
    <section className="homehero-mobile" aria-label="Featured supplement reviews">
      <div className="hhm-inner">
        <div className="hhm-eyebrow">
          <span>Fitlab Selects</span>
          <span className="hhm-eyebrow-dot" />
          <span>{s.category}</span>
        </div>

        <div key={active} className="hhm-body">
          <h1 className="hhm-title">
            {s.headline} <em>{s.headlineEm}</em>
          </h1>

          <div className="hhm-stage">
            <img className="hhm-img" src={s.image} alt={s.alt} loading="eager" />
            <div className="hhm-fsp">
              <span className="hhm-fsp-score">{s.fsp}</span>
              <span className="hhm-fsp-meta">
                <b>FSP Score</b>
                {s.badge}
              </span>
            </div>
          </div>

          <div className="hhm-pillars">
            {s.pillars.map((p) => (
              <div className="hhm-pillar" key={p.name}>
                <span className="hhm-pillar-h">{p.name} · {p.score}</span>
                <span className="hhm-pillar-n">{p.note}</span>
              </div>
            ))}
          </div>

          <div className="hhm-tags">
            {s.tags.map((t) => (
              <span className="hhm-tag" key={t}>{t}</span>
            ))}
          </div>
        </div>

        <div className="hhm-ctas">
          <Link href={s.reviewUrl} className="btn-primary hhm-cta">Read the full review →</Link>
          <Link href="/methodology" className="hhm-secondary">How we score</Link>
        </div>

        <div className="hhm-foot">
          <div className="hhm-trust">
            {s.trust.map((t) => (
              <span className="hhm-trust-item" key={t}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0F7A5A" strokeWidth="2.8" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                {t}
              </span>
            ))}
          </div>
          <div className="hhm-dots">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                aria-label={`Show featured review ${i + 1}`}
                className={"hhm-mdot" + (i === active ? " is-active" : "")}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
