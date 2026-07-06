import type { Metadata } from "next";
import Link from "next/link";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "AG1 Review (2026): Is Athletic Greens Worth $99?",
  description:
    "AG1 (Athletic Greens) review: NSF-certified quality and 75 ingredients, but proprietary blends hide every dose and it costs $3.30 a serving. Evidence-led verdict: 6.2/10.",
  alternates: { canonical: "/reviews/ag1" },
  openGraph: {
    title: "AG1 Review (2026): Is Athletic Greens Worth It?",
    description:
      "A genuinely well-made, sport-tested greens powder that's hard to fault on quality — and hard to justify on price and transparency.",
    url: "https://fitlabreviews.com/reviews/ag1",
    type: "article",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Review data
// ─────────────────────────────────────────────────────────────────────────────
const OVERALL = 6.2;
const AFFILIATE_URL = "https://drinkag1.com";

const verdictLine =
  "A genuinely well-made, sport-tested greens powder that's hard to fault on quality — and hard to justify on price and transparency.";

const pillars: { label: string; score: number; note: string }[] = [
  {
    label: "Formula & breadth",
    score: 7,
    note: "75 quality ingredients across vitamins, minerals, greens, probiotics and adaptogens. Comprehensive — but kitchen-sink breadth invites underdosing.",
  },
  {
    label: "Transparency",
    score: 4,
    note: "Every dose outside the vitamin/mineral panel is buried in proprietary blends. You cannot verify what you're actually getting.",
  },
  {
    label: "Third-party testing",
    score: 9,
    note: "NSF Certified for Sport — banned-substance screened, purity and potency verified batch to batch. Genuinely rare in this category.",
  },
  {
    label: "Evidence",
    score: 6,
    note: "Real randomized gut-microbiome trials exist, but they're company-funded and modest. Many ingredients are unproven at undisclosed doses.",
  },
  {
    label: "Value",
    score: 4,
    note: "$3.30 a serving is roughly triple the greens-powder average. High quality, priced like a luxury.",
  },
];

const specs: { label: string; value: string }[] = [
  { label: "Form", value: "Greens powder" },
  { label: "Serving", value: "13 g / scoop" },
  { label: "Servings", value: "30 per pouch" },
  { label: "Calories", value: "40 kcal" },
  { label: "Ingredients", value: "75+" },
  { label: "Testing", value: "NSF Cert. for Sport" },
  { label: "Price / serving", value: "$2.63–3.30" },
  { label: "Probiotics", value: "~10 bn CFU" },
];

const pros: string[] = [
  "NSF Certified for Sport — one of the few greens powders with real banned-substance and potency testing.",
  "Covers common micronutrient gaps in a single, genuinely convenient 30-second drink.",
  "Five clinically studied probiotic strains at ~10 billion CFU, with company RCTs showing gut colonisation.",
  "Palatable — a mild tropical-green taste most people tolerate cold, unlike many grassy competitors.",
  "Consistent, well-audited manufacturing and a no-questions subscription cancellation.",
];

const cons: string[] = [
  "Proprietary blends hide the dose of almost everything except the vitamin panel.",
  "At $3.30 a serving it's ~3× the category average — roughly $1,000 a year.",
  "Several water-soluble vitamins are dosed at absurd multiples of the RDA (B12 at 16,667%).",
  "The 'foundational nutrition' pitch oversells: it is not a whole-food or protein replacement.",
  "Much of the marketing rests on podcast sponsorship rather than head-to-head evidence.",
];

const megadoses: { nutrient: string; dv: string; note: string }[] = [
  { nutrient: "Vitamin B12", dv: "16,667%", note: "Water-soluble; the excess is simply excreted in urine." },
  { nutrient: "Biotin (B7)", dv: "1,100%", note: "Deficiency is rare; megadoses can skew some lab blood tests." },
  { nutrient: "Vitamin C", dv: "556%", note: "Absorption plateaus around 200 mg; the rest is largely excreted." },
];

const compareRows: { label: string; ag1: string; typical: string; diy: string }[] = [
  { label: "Price / month", ag1: "$79–99", typical: "$45–60", diy: "~$25–35" },
  { label: "Cost / serving", ag1: "$2.63–3.30", typical: "$1.50–2.00", diy: "~$0.65" },
  { label: "Doses disclosed", ag1: "Vitamins only", typical: "Varies", diy: "Fully — you choose" },
  { label: "NSF Cert. for Sport", ag1: "Yes", typical: "Rarely", diy: "Product-dependent" },
  { label: "Convenience", ag1: "High", typical: "High", diy: "Low" },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Is AG1 actually worth the money?",
    a: "For most people, no — not on value alone. AG1 is a high-quality, NSF-certified product, but at $3.30 a serving it costs roughly three times the average greens powder and about $1,000 a year. It makes the most sense if you value the sport certification, want one-drink convenience, and aren't chasing clinical doses of any single ingredient. If you are, buying proven basics separately is far cheaper.",
  },
  {
    q: "Does AG1 replace a multivitamin?",
    a: "Broadly, yes — it contains 30 vitamins and minerals, most of them synthetically added, at doses that meet or wildly exceed daily targets. But it is not a whole-food replacement and provides negligible protein, fibre or calories. Think of it as a premium multivitamin-plus-probiotic, not a meal or a greens substitute for actual vegetables.",
  },
  {
    q: "What does 'proprietary blend' mean and why does it matter?",
    a: "It means AG1 lists groups of ingredients with only a combined weight, not the amount of each one. Outside the vitamin panel, you can't tell whether the ashwagandha, greens, or mushroom extracts are present at researched doses or trace amounts. For a $99 product, that lack of transparency is the single biggest mark against it.",
  },
  {
    q: "Is AG1 safe, and is it third-party tested?",
    a: "AG1 is NSF Certified for Sport, which screens for banned substances and verifies label accuracy and purity — a meaningful safeguard most greens powders lack. It's safe for healthy adults, but the vitamin K content can interact with blood thinners, and anyone pregnant, nursing, or on medication should check with a clinician first.",
  },
  {
    q: "Does the science actually support AG1?",
    a: "The strongest evidence is for gut health: company-funded randomized trials show four weeks of AG1 increased beneficial gut species like L. acidophilus and B. bifidum. That's real but narrow, and industry-funded. The broader 'foundational nutrition' claims — energy, immunity, focus — rest on the individual ingredients, many of which are at undisclosed and likely sub-clinical doses.",
  },
  {
    q: "Who should skip AG1?",
    a: "Anyone on a tight budget, anyone who already eats plenty of vegetables and takes a cheap multivitamin, and anyone who wants clinical doses of specific compounds (creatine, omega-3, vitamin D). For those goals, a handful of single-ingredient, third-party-tested supplements delivers more for a fraction of the price.",
  },
];

const references: { text: string; url: string }[] = [
  {
    text: "Kern M, et al. The effects of AG1 supplementation on the gut microbiome of healthy adults: a randomized, double-blind, placebo-controlled clinical trial. Nutrients / Front. 2024.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11445888/",
  },
  {
    text: "AG1, a Novel Synbiotic, Maintains Gut Barrier Function following Inflammatory Challenge in a Caco-2/THP1-Blue Co-Culture Model. 2024.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11278950/",
  },
  {
    text: "NSF Certified for Sport — Athletic Greens AG1 product listing.",
    url: "https://www.nsfsport.com/certified-products/listing-detail.php?id=1696951",
  },
  {
    text: "NIH Office of Dietary Supplements — Vitamin B12 Fact Sheet (on excess water-soluble vitamins).",
    url: "https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/",
  },
];

const related: { href: string; label: string }[] = [
  { href: "/blog/electrolytes-do-you-need-them", label: "Electrolytes: Do You Actually Need Them?" },
  { href: "/blog/collagen-skin-joints", label: "Collagen for Skin and Joints: The Evidence" },
  { href: "/reviews/transparent-labs-creatine-hmb", label: "Transparent Labs Creatine HMB — Reviewed" },
];

// Section prose (kept as constants to avoid unescaped-entity lint noise in JSX)
const intro =
  "AG1 — the greens powder formerly called Athletic Greens — is the most-marketed supplement of the podcast era. One scoop, 75 ingredients, a promise of 'foundational nutrition' in a single daily drink. Strip away the sponsorship reads and you find a genuinely well-made product with two stubborn problems: you can't see most of the doses, and it costs about a thousand dollars a year. This is our evidence-led take on where it earns its price and where it doesn't.";

const quickWho =
  "Buy it if you want a single, sport-certified daily drink that covers micronutrient gaps and you value convenience over cost. Skip it if you're on a budget, already eat your vegetables, or want clinical doses of specific compounds — those are cheaper bought separately.";

const formulaParas = [
  "AG1 packs 75+ ingredients into a 13-gram scoop: a full spread of vitamins and minerals, a greens and phytonutrient complex, digestive enzymes, mushrooms, adaptogens like ashwagandha, and a probiotic blend. The vitamin panel is transparent and, if anything, aggressive — the rest is where the picture blurs.",
  "The problem isn't quality; it's disclosure. Everything outside the vitamin/mineral table sits inside proprietary blends, so you get a combined weight for a group of ingredients but no individual doses. In a 13-gram scoop shared across dozens of components, plenty of them almost certainly land below the amounts used in research. You're trusting the formula rather than verifying it.",
];

const megadoseIntro =
  "The vitamin panel swings the other way — not too little, but far too much. Several water-soluble vitamins are dosed at multiples of the daily value that the body cannot use and simply excretes:";

const megadoseOutro =
  "None of this is dangerous for healthy adults, but it is a marketing decision as much as a nutritional one: a big '%DV' number reads well on a label even when the excess ends up in the toilet.";

const evidenceParas = [
  "AG1's best evidence is for the gut. In a company-funded randomized, double-blind, placebo-controlled trial, four weeks of daily AG1 enriched beneficial gut species — including L. acidophilus and B. bifidum — showing the probiotics survive digestion and reach the large intestine. A separate lab (Caco-2 cell) study suggested the synbiotic helps maintain gut-barrier function under an inflammatory challenge.",
  "Take that for what it is: real, randomized, and narrow — and paid for by the manufacturer, which doesn't invalidate it but does warrant caution. The broader promises woven through AG1's marketing — sustained energy, immunity, focus — don't ride on trials of the finished product. They lean on the reputations of individual ingredients, many of which are present at undisclosed and probably sub-clinical doses. Believe the gut data; be skeptical of the halo around it.",
];

const valueParas = [
  "Here's the math, in USD as of July 2026. A 30-serving pouch is $99 one-off, or about $79 a month on the annual subscription — $2.63 to $3.30 per day, and roughly $950–1,190 a year. The greens-powder category averages closer to $1.50–2.00 a serving, so you're paying a premium of about 60–120% for the brand, the ingredient count, and the NSF certification.",
  "The honest alternative for most goals is to buy the proven basics à la carte: creatine monohydrate (~$0.15/day), vitamin D3 (~$0.05/day), fish oil (~$0.30/day), and a cheap third-party-tested multivitamin (~$0.15/day) comes to about $0.65 a day — a fifth of AG1's cost — with every dose on the label. What you lose is convenience and the single-scoop ritual. What you gain is transparency and roughly $800 a year.",
];

const bottomLine =
  "AG1 is a quality product sold at a premium that only a specific buyer should pay. If the sport certification, the convenience, and the all-in-one format genuinely matter to you — and the cost doesn't sting — it delivers on what it is. For everyone else, the same nutritional ground is covered by a few transparent, third-party-tested basics at a fraction of the price. Great powder; hard price.";

// ─────────────────────────────────────────────────────────────────────────────
// Small presentational helpers (server-rendered, no client JS)
// ─────────────────────────────────────────────────────────────────────────────
const label: React.CSSProperties = {
  fontFamily: "var(--font-jetbrains), monospace",
  fontSize: 10,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
};
const serif: React.CSSProperties = { fontFamily: "var(--font-newsreader), Georgia, serif" };

function ScoreBar({ score }: { score: number }) {
  const pct = Math.round((score / 10) * 100);
  const color = score >= 7 ? "#0F7A5A" : score >= 5 ? "#C98A1E" : "#B4483C";
  return (
    <div style={{ height: 8, borderRadius: 99, background: "#E9EEE9", overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 99 }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD
// ─────────────────────────────────────────────────────────────────────────────
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Review",
  itemReviewed: {
    "@type": "Product",
    name: "AG1",
    alternateName: "Athletic Greens AG1",
    brand: { "@type": "Brand", name: "AG1 (Athletic Greens)" },
    category: "Greens powder / foundational nutrition supplement",
    offers: { "@type": "Offer", price: "99.00", priceCurrency: "USD", availability: "https://schema.org/InStock" },
  },
  reviewRating: {
    "@type": "Rating",
    ratingValue: OVERALL,
    bestRating: 10,
    worstRating: 0,
  },
  name: "AG1 Review (2026): Is Athletic Greens Worth It?",
  author: { "@type": "Organization", name: "Fitlabreviews Editorial", url: "https://fitlabreviews.com/about" },
  publisher: { "@id": "https://fitlabreviews.com/#organization" },
  datePublished: "2026-07-06",
  dateModified: "2026-07-06",
  reviewBody: verdictLine,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────
export default function AG1ReviewPage() {
  const pct = Math.round((OVERALL / 10) * 100);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div style={{ background: "#FFFFFF" }}>
        {/* Affiliate disclosure */}
        <div style={{ background: "#17211C", color: "rgba(255,255,255,0.72)", fontSize: 11.5, textAlign: "center", padding: "7px 16px", lineHeight: 1.5 }}>
          We independently research every product. If you buy through a link on this page we may earn a commission — it never changes our score.
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: "1px solid #E4E8E5", background: "#F6F8F6" }} className="breadcrumb-pad">
          <div style={{ maxWidth: 1080, margin: "0 auto", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#6B7770" }}>
            <Link href="/" style={{ color: "#6B7770", textDecoration: "none" }}>Home</Link><span>›</span>
            <Link href="/reviews" style={{ color: "#6B7770", textDecoration: "none" }}>Reviews</Link><span>›</span>
            <span style={{ color: "#17211C" }}>AG1</span>
          </div>
        </div>

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <header style={{ borderBottom: "1px solid #E4E8E5" }}>
          <div
            style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gap: 40, alignItems: "center" }}
            className="ag1-hero container-pad"
          >
            {/* Left: title block */}
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
                <span style={{ ...label, color: "#0F7A5A" }}>Greens Powder</span>
                <span style={{ width: 4, height: 4, borderRadius: 99, background: "#C6D2CB" }} />
                <span style={{ ...label, color: "#6B7770" }}>Foundational Nutrition</span>
                <span style={{ ...label, color: "#6B7770" }}>· REV-2026-046</span>
              </div>

              <h1 style={{ ...serif, fontSize: "clamp(2.2rem, 5.5vw, 3.4rem)", fontWeight: 800, letterSpacing: "-0.025em", color: "#17211C", lineHeight: 1.02, margin: "0 0 18px" }}>
                AG1 Review <span style={{ color: "#0F7A5A" }}>(2026)</span>
              </h1>

              <p style={{ fontSize: 18, lineHeight: 1.6, color: "#3F4B43", maxWidth: 560, margin: "0 0 22px" }}>
                {verdictLine}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", fontSize: 12.5, color: "#6B7770" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#F2F8F4", border: "1px solid #CFE6DB", color: "#0F7A5A", padding: "4px 10px", borderRadius: 99, fontWeight: 700, fontSize: 11 }}>
                  ✓ Evidence-based
                </span>
                <span>By <strong style={{ color: "#17211C" }}>Fitlab Research Team</strong></span>
                <span style={{ color: "#C6D2CB" }}>·</span>
                <span>Reviewed by Pankaj Singh, B. Pharm</span>
                <span style={{ color: "#C6D2CB" }}>·</span>
                <span>Updated July 2026</span>
              </div>
            </div>

            {/* Right: bespoke score panel */}
            <aside
              style={{
                background: "#17211C",
                borderRadius: 22,
                padding: "28px 26px",
                color: "#FFFFFF",
                boxShadow: "0 24px 60px -30px rgba(15,122,90,0.55)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 22 }}>
                {/* Conic score ring */}
                <div
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: "50%",
                    background: `conic-gradient(#14A474 ${pct}%, #2C3A32 ${pct}% 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <div style={{ width: 84, height: 84, borderRadius: "50%", background: "#17211C", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ ...serif, fontSize: 30, fontWeight: 800, lineHeight: 1 }}>{OVERALL.toFixed(1)}</span>
                    <span style={{ ...label, color: "rgba(255,255,255,0.5)", fontSize: 9, marginTop: 3 }}>Out of 10</span>
                  </div>
                </div>
                <div>
                  <div style={{ ...label, color: "#7FD6B4", marginBottom: 6 }}>FitLab Score</div>
                  <div style={{ ...serif, fontSize: 19, fontWeight: 700, lineHeight: 1.2 }}>Premium quality,<br />premium price</div>
                </div>
              </div>

              {/* Pillar mini-bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {pillars.map((p) => {
                  const barPct = Math.round((p.score / 10) * 100);
                  return (
                    <div key={p.label}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
                        <span style={{ color: "rgba(255,255,255,0.82)" }}>{p.label}</span>
                        <span style={{ fontWeight: 700, color: "#FFFFFF" }}>{p.score}<span style={{ color: "rgba(255,255,255,0.4)" }}>/10</span></span>
                      </div>
                      <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                        <div style={{ width: `${barPct}%`, height: "100%", borderRadius: 99, background: p.score >= 7 ? "#14A474" : p.score >= 5 ? "#E0A93B" : "#E07A6B" }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <a
                href={AFFILIATE_URL}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                style={{ display: "block", textAlign: "center", marginTop: 22, background: "#14A474", color: "#06120C", fontWeight: 800, padding: "13px 20px", borderRadius: 12, textDecoration: "none", fontSize: 14.5 }}
              >
                Check current price at AG1 →
              </a>
              <p style={{ fontSize: 10.5, color: "rgba(255,255,255,0.42)", textAlign: "center", margin: "10px 0 0" }}>
                ~$79/mo on subscription · $99 one-off · 30 servings
              </p>
            </aside>
          </div>
        </header>

        {/* ── QUICK VERDICT ────────────────────────────────────────────── */}
        <section style={{ maxWidth: 1080, margin: "0 auto" }} className="container-pad">
          <div style={{ display: "grid", gap: 0 }}>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: "#2D2926", maxWidth: 760, margin: "0 0 28px" }}>{intro}</p>

            <div style={{ background: "#FFF5EB", border: "1px solid #EBD8C3", borderLeft: "4px solid #C98A1E", borderRadius: 12, padding: "20px 24px", maxWidth: 760 }}>
              <div style={{ ...label, color: "#7A5A0A", marginBottom: 8 }}>The verdict in 30 seconds</div>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "#3D2E22", margin: 0 }}>{quickWho}</p>
            </div>
          </div>
        </section>

        {/* ── SPEC STRIP ───────────────────────────────────────────────── */}
        <section style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px 8px" }}>
          <div className="ag1-specs" style={{ display: "grid", gap: 1, background: "#E4E8E5", border: "1px solid #E4E8E5", borderRadius: 14, overflow: "hidden" }}>
            {specs.map((s) => (
              <div key={s.label} style={{ background: "#FBFCFB", padding: "16px 14px" }}>
                <div style={{ ...label, color: "#8A938C", fontSize: 9, marginBottom: 6 }}>{s.label}</div>
                <div style={{ ...serif, fontSize: 17, fontWeight: 700, color: "#17211C", lineHeight: 1.15 }}>{s.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SCORECARD ────────────────────────────────────────────────── */}
        <section style={{ maxWidth: 1080, margin: "0 auto" }} className="container-pad">
          <h2 style={{ ...serif, fontSize: 26, fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", margin: "0 0 6px" }}>How we scored it</h2>
          <p style={{ fontSize: 14, color: "#6B7770", margin: "0 0 26px" }}>Five weighted pillars — quality and testing pull the score up; transparency and value drag it down.</p>

          <div style={{ display: "grid", gap: 18 }}>
            {pillars.map((p) => (
              <div key={p.label} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: 10, borderBottom: "1px solid #F0F2F0", paddingBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
                  <span style={{ ...serif, fontSize: 18, fontWeight: 700, color: "#17211C" }}>{p.label}</span>
                  <span style={{ ...serif, fontSize: 18, fontWeight: 800, color: p.score >= 7 ? "#0F7A5A" : p.score >= 5 ? "#C98A1E" : "#B4483C" }}>
                    {p.score}<span style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 600 }}>/10</span>
                  </span>
                </div>
                <ScoreBar score={p.score} />
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "#3F4B43", margin: 0 }}>{p.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── PROS & CONS ──────────────────────────────────────────────── */}
        <section style={{ maxWidth: 1080, margin: "0 auto" }} className="container-pad">
          <div className="ag1-proscons" style={{ display: "grid", gap: 18 }}>
            <div style={{ border: "1px solid #CFE6DB", background: "#F4FAF7", borderRadius: 16, padding: "24px 26px" }}>
              <div style={{ ...label, color: "#0F7A5A", marginBottom: 16 }}>✓ What we liked</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 13 }}>
                {pros.map((t, i) => (
                  <li key={i} style={{ display: "flex", gap: 11, fontSize: 14.5, lineHeight: 1.6, color: "#20302A" }}>
                    <span style={{ color: "#0F7A5A", fontWeight: 800, flexShrink: 0 }}>+</span>{t}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ border: "1px solid #EAD7D3", background: "#FCF6F4", borderRadius: 16, padding: "24px 26px" }}>
              <div style={{ ...label, color: "#B4483C", marginBottom: 16 }}>✕ What held it back</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 13 }}>
                {cons.map((t, i) => (
                  <li key={i} style={{ display: "flex", gap: 11, fontSize: 14.5, lineHeight: 1.6, color: "#3A2A26" }}>
                    <span style={{ color: "#B4483C", fontWeight: 800, flexShrink: 0 }}>−</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── WHAT'S IN IT ─────────────────────────────────────────────── */}
        <section style={{ maxWidth: 760, margin: "0 auto" }} className="container-pad">
          <h2 style={{ ...serif, fontSize: 26, fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", margin: "0 0 18px" }}>What&apos;s actually in it</h2>
          {formulaParas.map((t, i) => (
            <p key={i} style={{ fontSize: 16, lineHeight: 1.78, color: "#2D2926", margin: "0 0 18px" }}>{t}</p>
          ))}

          <p style={{ fontSize: 16, lineHeight: 1.78, color: "#2D2926", margin: "0 0 16px" }}>{megadoseIntro}</p>

          <div className="review-table-wrap" style={{ margin: "0 0 16px" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 520, width: "100%" }}>
              <thead>
                <tr style={{ background: "#F6F8F6" }}>
                  <th style={{ textAlign: "left", padding: "11px 14px", fontSize: 12, ...label, color: "#3F4B43" }}>Nutrient</th>
                  <th style={{ textAlign: "left", padding: "11px 14px", fontSize: 12, ...label, color: "#3F4B43" }}>% Daily Value</th>
                  <th style={{ textAlign: "left", padding: "11px 14px", fontSize: 12, ...label, color: "#3F4B43" }}>Reality check</th>
                </tr>
              </thead>
              <tbody>
                {megadoses.map((m) => (
                  <tr key={m.nutrient} style={{ borderTop: "1px solid #EDEFED" }}>
                    <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: "#17211C" }}>{m.nutrient}</td>
                    <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: "#B4483C", whiteSpace: "nowrap" }}>{m.dv}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13.5, color: "#3F4B43", lineHeight: 1.55 }}>{m.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.78, color: "#2D2926", margin: 0 }}>{megadoseOutro}</p>
        </section>

        {/* ── EVIDENCE ─────────────────────────────────────────────────── */}
        <section style={{ maxWidth: 760, margin: "0 auto" }} className="container-pad">
          <h2 style={{ ...serif, fontSize: 26, fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", margin: "0 0 18px" }}>Does the evidence hold up?</h2>
          {evidenceParas.map((t, i) => (
            <p key={i} style={{ fontSize: 16, lineHeight: 1.78, color: "#2D2926", margin: "0 0 18px" }}>{t}</p>
          ))}
          <div style={{ background: "#F2F8F4", border: "1px solid #CFE6DB", borderLeft: "4px solid #0F7A5A", borderRadius: 12, padding: "18px 22px" }}>
            <div style={{ ...label, color: "#0F7A5A", marginBottom: 8 }}>What this means</div>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#17211C", margin: 0 }}>
              Trust the gut-microbiome result — it&apos;s a real randomized trial. Treat the wider &quot;energy, immunity, focus&quot; halo as marketing until independent trials of the finished product exist.
            </p>
          </div>
        </section>

        {/* ── PRICE & VALUE ────────────────────────────────────────────── */}
        <section style={{ maxWidth: 760, margin: "0 auto" }} className="container-pad">
          <h2 style={{ ...serif, fontSize: 26, fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", margin: "0 0 18px" }}>Price &amp; value</h2>
          {valueParas.map((t, i) => (
            <p key={i} style={{ fontSize: 16, lineHeight: 1.78, color: "#2D2926", margin: "0 0 18px" }}>{t}</p>
          ))}

          {/* Comparison table */}
          <div className="review-table-wrap" style={{ marginTop: 6 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 560, width: "100%" }}>
              <thead>
                <tr style={{ background: "#17211C", color: "#FFFFFF" }}>
                  <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 12, ...label, color: "rgba(255,255,255,0.7)" }}></th>
                  <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 13, fontWeight: 800, color: "#7FD6B4" }}>AG1</th>
                  <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 13, fontWeight: 700 }}>Typical greens</th>
                  <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 13, fontWeight: 700 }}>Build-your-own</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r, i) => (
                  <tr key={r.label} style={{ background: i % 2 ? "#F9FBF9" : "#FFFFFF", borderTop: "1px solid #EDEFED" }}>
                    <td style={{ padding: "12px 14px", fontSize: 13.5, fontWeight: 700, color: "#3F4B43" }}>{r.label}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13.5, fontWeight: 700, color: "#0F7A5A" }}>{r.ag1}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13.5, color: "#3F4B43" }}>{r.typical}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13.5, color: "#3F4B43" }}>{r.diy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── BOTTOM LINE ──────────────────────────────────────────────── */}
        <section style={{ maxWidth: 1080, margin: "0 auto" }} className="container-pad">
          <div style={{ background: "linear-gradient(135deg, #17211C 0%, #0F3A2C 100%)", borderRadius: 20, padding: "36px 34px", color: "#FFFFFF" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, flexWrap: "wrap" }}>
              <span style={{ ...serif, fontSize: 40, fontWeight: 800, lineHeight: 1 }}>{OVERALL.toFixed(1)}</span>
              <span style={{ ...label, color: "#7FD6B4", fontSize: 11 }}>/ 10 · FitLab Score</span>
            </div>
            <h2 style={{ ...serif, fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 14px" }}>The bottom line</h2>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.86)", maxWidth: 720, margin: "0 0 24px" }}>{bottomLine}</p>
            <a
              href={AFFILIATE_URL}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="btn-primary"
              style={{ fontSize: 14.5 }}
            >
              Check current price at AG1 →
            </a>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section style={{ maxWidth: 760, margin: "0 auto" }} className="container-pad">
          <h2 style={{ ...serif, fontSize: 26, fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", margin: "0 0 20px" }}>Frequently asked questions</h2>
          <div style={{ border: "1px solid #E4E8E5", borderRadius: 14, overflow: "hidden" }}>
            {faqs.map((f, i) => (
              <details key={i} className="faq-item">
                <summary>{f.q}</summary>
                <p className="faq-answer">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── SOURCES ──────────────────────────────────────────────────── */}
        <section style={{ maxWidth: 760, margin: "0 auto" }} className="container-pad">
          <details style={{ border: "1px solid #E4E8E5", borderRadius: 12, overflow: "hidden" }}>
            <summary style={{ padding: "14px 16px", cursor: "pointer", fontWeight: 700, color: "#17211C", fontSize: 14, background: "#F6F8F6" }}>
              Sources &amp; references ({references.length})
            </summary>
            <ol style={{ padding: "14px 16px 14px 34px", display: "flex", flexDirection: "column", gap: 8, margin: 0 }}>
              {references.map((r, i) => (
                <li key={i} style={{ fontSize: 12.5, color: "#3F4B43", lineHeight: 1.6, fontFamily: "var(--font-jetbrains), monospace" }}>
                  {r.text}{" "}
                  <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: "#0F7A5A", fontWeight: 600, textDecoration: "none" }}>Source ↗</a>
                </li>
              ))}
            </ol>
          </details>
        </section>

        {/* ── READ NEXT ────────────────────────────────────────────────── */}
        <section style={{ maxWidth: 1080, margin: "0 auto" }} className="container-pad">
          <div style={{ ...label, color: "#0F7A5A", marginBottom: 16 }}>Read next</div>
          <div className="ag1-related" style={{ display: "grid", gap: 12 }}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} style={{ display: "block", border: "1px solid #E4E8E5", borderRadius: 12, padding: "18px 20px", textDecoration: "none", color: "#17211C", fontWeight: 600, fontSize: 15, lineHeight: 1.4 }}>
                {r.label} <span style={{ color: "#0F7A5A" }}>→</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
