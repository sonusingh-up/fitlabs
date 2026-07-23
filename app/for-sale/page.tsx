import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FitLabReviews.com Is For Sale — Premium Health & Fitness Review Site",
  description:
    "Acquire a fully-built health and fitness supplement review website. Includes domain, content, Next.js codebase, Sanity CMS, and email system. Asking $7,500.",
  robots: { index: true, follow: true },
};

const CONTACT_EMAIL = "pankajkumarseo135@gmail.com";
const ASKING_PRICE = "$7,500";

const included = [
  {
    icon: "🌐",
    title: "Premium Domain",
    desc: "FitLabReviews.com — a brandable, keyword-rich domain in the high-value health & fitness niche.",
  },
  {
    icon: "💻",
    title: "Full Next.js Codebase",
    desc: "Production-ready Next.js 14 + TypeScript + Tailwind CSS — clean, scalable, and developer-friendly.",
  },
  {
    icon: "📝",
    title: "Sanity CMS Setup",
    desc: "Fully configured Sanity Studio with review, blog, ingredient, and product schemas ready to publish.",
  },
  {
    icon: "📦",
    title: "All Published Content",
    desc: "Review articles, ingredient guides, and blog posts — all transferred to the new owner.",
  },
  {
    icon: "📧",
    title: "Email Templates",
    desc: "Transactional and newsletter HTML email templates for contact, confirmation, and subscriber flows.",
  },
  {
    icon: "🛒",
    title: "Amazon Affiliate Integration",
    desc: "Built-in Amazon product card system with caching, ready to generate affiliate revenue from day one.",
  },
  {
    icon: "🔍",
    title: "SEO Infrastructure",
    desc: "Structured data, metadata, sitemap, IndexNow integration — built to rank from the start.",
  },
  {
    icon: "👤",
    title: "Auth & User System",
    desc: "Supabase authentication with user goals, saved articles, and newsletter subscription flows.",
  },
];

const whyBuy = [
  {
    stat: "High-Intent Niche",
    desc: "Health & supplement shoppers are among the highest-converting audiences for affiliate content.",
  },
  {
    stat: "Built Infrastructure",
    desc: "Skip 6–12 months of development. Everything from CMS to email to auth is production-ready.",
  },
  {
    stat: "Scalable CMS",
    desc: "Sanity makes it trivial to publish new reviews and articles without touching code.",
  },
  {
    stat: "Clean Codebase",
    desc: "TypeScript, ESLint-enforced, modular component architecture — easy to hand off to any developer.",
  },
];

export default function ForSalePage() {
  const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=Inquiry%3A%20FitLabReviews.com%20Acquisition&body=Hi%2C%0A%0AI%27m%20interested%20in%20acquiring%20FitLabReviews.com.%20Please%20send%20me%20more%20details.%0A%0AThanks`;

  return (
    <main className="min-h-screen bg-white">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Available for Acquisition
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
            FitLabReviews<span className="text-amber-400">.com</span>
            <br />
            <span className="text-slate-300 text-3xl md:text-4xl font-semibold">is for sale</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            A fully-built, production-ready health & fitness supplement review website —
            domain, codebase, CMS, content, and email system included.
          </p>

          {/* Price card */}
          <div className="inline-flex flex-col items-center bg-white/5 border border-white/10 rounded-2xl px-10 py-6 backdrop-blur mb-10">
            <span className="text-slate-400 text-sm font-medium uppercase tracking-widest mb-1">Asking Price</span>
            <span className="text-5xl md:text-6xl font-black text-white tracking-tight">{ASKING_PRICE}</span>
            <span className="text-slate-500 text-sm mt-1">Open to reasonable offers</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={mailtoLink}
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-bold px-8 py-4 rounded-xl text-base transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send Acquisition Inquiry
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base transition-colors border border-white/20"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>

      {/* ── What's Included ── */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
              Everything transfers to you
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              This isn&apos;t just a domain flip. You&apos;re buying a complete, working business asset.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {included.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-amber-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Buy ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
              Why this is a smart buy
            </h2>
            <p className="text-slate-500 text-lg">
              Skip the build phase. Start publishing and monetising immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyBuy.map((item) => (
              <div
                key={item.stat}
                className="flex gap-4 p-6 rounded-2xl border border-slate-100 bg-slate-50"
              >
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">{item.stat}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="py-14 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-8">Tech Stack Included</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Next.js 14", "TypeScript", "Tailwind CSS", "Sanity CMS", "Supabase", "Amazon PA API", "Vercel-ready", "ESLint"].map((tech) => (
              <span
                key={tech}
                className="bg-white/10 border border-white/20 text-slate-300 text-sm font-medium px-4 py-2 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact / CTA ── */}
      <section className="py-20 px-4 bg-amber-50 border-t border-amber-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Ready to make an offer?
          </h2>
          <p className="text-slate-600 mb-3 text-lg">
            Email us directly and we&apos;ll respond within 24 hours.
          </p>
          <p className="text-slate-500 mb-8 text-sm">
            We can arrange an asset walkthrough, answer technical questions, and negotiate a smooth transfer.
          </p>

          <a
            href={mailtoLink}
            className="inline-flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold px-10 py-5 rounded-2xl text-lg transition-colors shadow-lg shadow-slate-900/20 mb-6"
          >
            <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {CONTACT_EMAIL}
          </a>

          <p className="text-slate-400 text-sm">
            Asking price:{" "}
            <span className="font-bold text-slate-700">{ASKING_PRICE}</span>
            {" "}· Open to reasonable offers · Secure asset transfer
          </p>
        </div>
      </section>

      {/* ── Footer note ── */}
      <div className="bg-slate-100 py-6 px-4 text-center">
        <Link href="/" className="text-slate-400 text-sm hover:text-slate-600 transition-colors">
          ← Back to FitLabReviews.com
        </Link>
      </div>
    </main>
  );
}
