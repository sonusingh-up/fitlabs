"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Changed key name — resets any previous dismissals
const STORAGE_KEY = "fitlab-sale-banner-v2";

export default function ForSaleBanner() {
  // Starts visible — hides only if previously dismissed
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) {
      setHidden(true);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "1");
    setHidden(false);
    // Force hide via class instead of unmounting to avoid flicker
    const el = document.getElementById("for-sale-banner");
    if (el) el.style.display = "none";
  };

  if (hidden) return null;

  return (
    <div id="for-sale-banner" className="relative z-50 bg-amber-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Pulsing dot */}
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
          </span>
          <p className="text-sm font-semibold truncate">
            🏷️ FitLabReviews.com is for sale — Asking{" "}
            <span className="underline underline-offset-2">$7,500</span>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/for-sale"
            className="text-xs font-bold bg-white text-amber-600 px-3 py-1.5 rounded-full hover:bg-amber-50 transition-colors whitespace-nowrap"
          >
            View Details →
          </Link>
          <button
            onClick={dismiss}
            aria-label="Dismiss banner"
            className="text-white/80 hover:text-white transition-colors p-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
