"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-spy table of contents for the AG1 review sidebar.
 * Highlights the section currently in view and smooth-scrolls with a
 * sticky-header offset when a link is clicked.
 */
export default function AG1Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry nearest the top of the reading zone.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-24% 0px -66% 0px", threshold: 0 },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  function go(e: React.MouseEvent, id: string) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: y, behavior: "smooth" });
    setActive(id);
    if (typeof history.replaceState === "function") history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {items.map((it, i) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          onClick={(e) => go(e, it.id)}
          className={`ag1-toc-link${active === it.id ? " is-active" : ""}`}
        >
          <span className="ag1-toc-bar" aria-hidden />
          <span className="ag1-toc-num">{String(i + 1).padStart(2, "0")}</span>
          <span className="ag1-toc-label">{it.label}</span>
        </a>
      ))}
    </nav>
  );
}
